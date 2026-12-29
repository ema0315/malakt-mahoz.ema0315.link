import hashlib
import http.server
import io
import json
import os
import pathlib
import platform
import subprocess
import sys
import tarfile
import tempfile
import threading
import unittest
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def served_content_type(path):
    current = None
    for line in (ROOT / "_headers").read_text(encoding="utf-8").splitlines():
        if line and not line[0].isspace():
            current = line.strip()
        elif current == path and line.strip().startswith("Content-Type:"):
            return line.split(":", 1)[1].strip()
    raise AssertionError(f"_headers に {path} の Content-Type がありません")


def this_platform():
    machine = platform.machine().lower()
    if sys.platform == "darwin" and machine == "arm64":
        return "macos-aarch64"
    if sys.platform.startswith("linux") and machine in ("x86_64", "amd64"):
        return "linux-x86_64"
    if sys.platform == "win32" and machine in ("amd64", "x86_64", "arm64"):
        return "windows-x86_64"
    return None


LINUX_INSTALL = """#!/usr/bin/env bash
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd)
data=${XDG_DATA_HOME:-$HOME/.local/share}
bin=$HOME/.local/bin
install -Dm755 "$here/malakt-mahoz" "$bin/malakt-mahoz"
install -Dm755 "$here/malakt" "$bin/malakt"
install -Dm644 "$here/malakt-mahoz.desktop" "$data/applications/io.github.ema0315.malakt-mahoz.desktop"
echo "$bin/malakt-mahoz に入れました。"
"""


def binary_of(version):
    return f"malakt-mahoz {version}".encode()


def terminal_of(version):
    return f"malakt {version}".encode()


def tar_gz(files):
    buffer = io.BytesIO()
    with tarfile.open(fileobj=buffer, mode="w:gz") as archive:
        for name, data, mode in files:
            info = tarfile.TarInfo(name)
            info.size = len(data)
            info.mode = mode
            archive.addfile(info, io.BytesIO(data))
    return buffer.getvalue()


def zipped(files):
    buffer = io.BytesIO()
    with zipfile.ZipFile(buffer, "w", zipfile.ZIP_DEFLATED) as archive:
        for name, data in files:
            archive.writestr(name, data)
    return buffer.getvalue()


def archive_of(target, version):
    top = f"malakt-mahoz-v{version}-{target}"
    if target == "linux-x86_64":
        return f"{top}.tar.gz", tar_gz([
            (f"{top}/LICENSE", b"license", 0o644),
            (f"{top}/malakt-mahoz", binary_of(version), 0o755),
            (f"{top}/malakt", terminal_of(version), 0o755),
            (f"{top}/malakt-mahoz.desktop", b"[Desktop Entry]\nExec=malakt-mahoz\n", 0o644),
            (f"{top}/install.sh", LINUX_INSTALL.encode(), 0o755),
        ])
    if target == "macos-aarch64":
        return f"{top}.tar.gz", tar_gz([
            (f"{top}/LICENSE", b"license", 0o644),
            (f"{top}/Malakt Mahoz.app/Contents/MacOS/malakt-mahoz", binary_of(version), 0o755),
            (f"{top}/Malakt Mahoz.app/Contents/MacOS/malakt", terminal_of(version), 0o755),
            (f"{top}/Malakt Mahoz.app/Contents/Info.plist", b"<plist/>", 0o644),
        ])
    return f"{top}.zip", zipped([
        (f"{top}/LICENSE", b"license"),
        (f"{top}/malakt-mahoz.exe", binary_of(version)),
        (f"{top}/malakt.exe", terminal_of(version)),
        (f"{top}/malakt", b"#!/bin/sh\n"),
        (f"{top}/malakt-mahoz.com", terminal_of(version)),
        (f"{top}/malakt-mahoz", b"#!/bin/sh\n"),
    ])


class Releases:
    def __init__(self):
        self.routes = {}
        for script in ("install.sh", "install.ps1"):
            path = f"/{script}"
            self.routes[path] = (served_content_type(path), (ROOT / "site/static" / script).read_bytes())
        routes = self.routes

        class Handler(http.server.BaseHTTPRequestHandler):
            def do_GET(self):
                found = routes.get(self.path)
                status, content_type, body = (200, *found) if found else (404, "text/plain", b"not found")
                self.send_response(status)
                self.send_header("Content-Type", content_type)
                self.send_header("Content-Length", str(len(body)))
                self.send_header("Connection", "close")
                self.end_headers()
                self.wfile.write(body)

            def log_message(self, *args):
                pass

        self.server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), Handler)
        self.base = f"http://127.0.0.1:{self.server.server_address[1]}"
        threading.Thread(target=self.server.serve_forever, daemon=True).start()

    def publish(self, target, version, minimum=None):
        name, data = archive_of(target, version)
        digest = hashlib.sha256(data).hexdigest()
        download = f"/download/v{version}"
        latest = {
            "tag_name": f"v{version}",
            "name": f"v{version}",
            "body": "q7xk2mvp, z3rt8wna",
            "assets": [
                {"name": name, "browser_download_url": f"{self.base}{download}/{name}"},
                {"name": "SHA256SUMS", "browser_download_url": f"{self.base}{download}/SHA256SUMS"},
            ],
        }
        if minimum:
            latest["assets"].append({"name": "minimum-os", "browser_download_url": f"{self.base}{download}/minimum-os"})
            self.routes[f"{download}/minimum-os"] = ("application/octet-stream", f"{target} {minimum}\n".encode())
        self.routes["/latest"] = ("application/json", json.dumps(latest, indent=2).encode())
        self.routes[f"{download}/{name}"] = ("application/octet-stream", data)
        sums = f"{'0' * 64}  other.zip\n{digest}  {name}\n"
        self.routes[f"{download}/SHA256SUMS"] = ("application/octet-stream", sums.encode())

    def close(self):
        self.server.shutdown()
        self.server.server_close()


class Machine:
    def __init__(self, base, root):
        self.base = base
        self.root = Path(root)

    def install(self, language="en"):
        env = {k: v for k, v in os.environ.items() if k.lower() not in ("http_proxy", "https_proxy", "all_proxy", "xdg_data_home")}
        env["NO_PROXY"] = env["no_proxy"] = "127.0.0.1"
        env["LC_ALL"] = {"en": "en_US.UTF-8", "ja": "ja_JP.UTF-8"}[language]
        env["MALAKT_MAHOZ_RELEASE_API"] = f"{self.base}/latest"
        if sys.platform == "win32":
            env = {k: v for k, v in env.items() if k.upper() != "PSMODULEPATH"}
            env["LOCALAPPDATA"] = str(self.root / "local")
            env["APPDATA"] = str(self.root / "roaming")
            command = ["powershell", "-NoProfile", "-ExecutionPolicy", "Bypass", "-Command", f"[Console]::OutputEncoding = [Text.Encoding]::UTF8; [Globalization.CultureInfo]::CurrentUICulture = '{language}'; irm {self.base}/install.ps1 | iex"]
        else:
            env["HOME"] = str(self.root / "home")
            env["MALAKT_MAHOZ_APPS"] = str(self.root / "apps")
            command = ["sh", "-c", f"curl -fsSL {self.base}/install.sh | sh"]
        done = subprocess.run(command, env=env, capture_output=True)
        out = done.stdout.decode("utf-8", "replace")
        err = done.stderr.decode("utf-8", "replace")
        if done.returncode != 0:
            raise AssertionError(f"exit {done.returncode}\n{out}\n{err}")
        return out

    def installed_dir(self, target):
        return {
            "linux-x86_64": self.root / "home/.local/bin",
            "macos-aarch64": self.root / "apps",
        }.get(target, self.root / "local/Programs/Malakt Mahoz")

    def installed_binary(self, target):
        return {
            "linux-x86_64": self.installed_dir(target) / "malakt-mahoz",
            "macos-aarch64": self.installed_dir(target) / "Malakt Mahoz.app/Contents/MacOS/malakt-mahoz",
        }.get(target, self.installed_dir(target) / "malakt-mahoz.exe")

    def terminal(self, target):
        if target == "windows-x86_64":
            return self.installed_dir(target) / "malakt.exe"
        return self.root / "home/.local/bin/malakt"

    def alias(self, target):
        if target == "windows-x86_64":
            return self.installed_dir(target) / "malakt-mahoz.com"
        return self.root / "home/.local/bin/malakt-mahoz"

    def launcher(self, target):
        return {
            "linux-x86_64": self.root / "home/.local/share/applications/io.github.ema0315.malakt-mahoz.desktop",
            "macos-aarch64": self.root / "apps/Malakt Mahoz.app/Contents/Info.plist",
        }.get(target, self.root / "roaming/Microsoft/Windows/Start Menu/Programs/Malakt Mahoz.lnk")

    def names(self, target):
        return sorted(p.name for p in self.installed_dir(target).iterdir())


INSTALLED_NAMES = {
    "linux-x86_64": ["malakt", "malakt-mahoz"],
    "macos-aarch64": ["Malakt Mahoz.app"],
    "windows-x86_64": ["malakt", "malakt-mahoz", "malakt-mahoz.com", "malakt-mahoz.exe", "malakt.exe"],
}


def user_paths():
    import winreg

    with winreg.OpenKey(winreg.HKEY_CURRENT_USER, "Environment") as key:
        try:
            return winreg.QueryValueEx(key, "Path")[0]
        except FileNotFoundError:
            return None


def put_user_paths(paths):
    import winreg

    with winreg.OpenKey(winreg.HKEY_CURRENT_USER, "Environment", 0, winreg.KEY_SET_VALUE) as key:
        if paths is None:
            winreg.DeleteValue(key, "Path")
        else:
            winreg.SetValueEx(key, "Path", 0, winreg.REG_EXPAND_SZ, paths)


@unittest.skipUnless(this_platform(), "このマシン用のアプリはない")
class OneLinerTest(unittest.TestCase):
    def setUp(self):
        self.target = this_platform()
        self.releases = Releases()
        self.addCleanup(self.releases.close)
        root = tempfile.TemporaryDirectory()
        self.addCleanup(root.cleanup)
        self.machine = Machine(self.releases.base, root.name)
        if sys.platform == "win32":
            self.addCleanup(put_user_paths, user_paths())

    def test_the_scripts_ask_for_the_latest_release_which_is_never_a_prerelease(self):
        static = pathlib.Path(__file__).resolve().parent.parent / "site" / "static"
        for script in ["install.sh", "install.ps1"]:
            self.assertIn(
                "https://api.github.com/repos/ema0315/malakt-mahoz/releases/latest",
                (static / script).read_text(encoding="utf-8"),
            )

    def test_the_one_liner_installs_the_latest_release_with_a_launcher(self):
        self.releases.publish(self.target, "0.2.0")

        out = self.machine.install()

        self.assertEqual(self.machine.installed_binary(self.target).read_bytes(), binary_of("0.2.0"))
        self.assertTrue(self.machine.launcher(self.target).is_file())
        self.assertEqual(self.machine.names(self.target), INSTALLED_NAMES[self.target])
        self.assertEqual(self.machine.terminal(self.target).read_bytes(), terminal_of("0.2.0"))
        if self.target != "linux-x86_64":
            self.assertEqual(self.machine.alias(self.target).read_bytes(), terminal_of("0.2.0"))
        self.assertIn("v0.2.0", out)
        self.assertIn("Installed v0.2.0", out)
        self.assertIn("Run malakt to open the TUI.", out)
        if sys.platform != "win32":
            self.assertTrue(os.access(self.machine.installed_binary(self.target), os.X_OK))

    def test_the_one_liner_speaks_japanese_when_the_os_language_is_japanese(self):
        self.releases.publish(self.target, "0.2.0")

        out = self.machine.install("ja")

        self.assertIn("にインストールしました。" if self.target != "linux-x86_64" else "v0.2.0 をインストールしました。", out)
        self.assertIn("TUI は malakt で起動できます。", out)
        self.assertNotIn("Installed", out)

    def test_running_the_one_liner_again_replaces_it_with_the_newer_release(self):
        self.releases.publish(self.target, "0.2.0")
        self.machine.install()

        self.releases.publish(self.target, "0.3.0")
        out = self.machine.install()

        self.assertEqual(self.machine.installed_binary(self.target).read_bytes(), binary_of("0.3.0"))
        self.assertEqual(self.machine.names(self.target), INSTALLED_NAMES[self.target])
        self.assertEqual(self.machine.terminal(self.target).read_bytes(), terminal_of("0.3.0"))
        self.assertIn("v0.3.0", out)

    @unittest.skipIf(sys.platform == "win32", "macOS と Linux の下限")
    def test_a_release_for_a_newer_os_changes_nothing(self):
        self.releases.publish(self.target, "0.2.0", minimum="1.0")
        self.machine.install()

        self.releases.publish(self.target, "0.3.0", minimum="999.1")
        with self.assertRaisesRegex(AssertionError, "v0.3.0 needs .* 999.1 or later"):
            self.machine.install()

        self.assertEqual(self.machine.installed_binary(self.target).read_bytes(), binary_of("0.2.0"))
        self.assertEqual(self.machine.names(self.target), INSTALLED_NAMES[self.target])

    @unittest.skipUnless(sys.platform == "win32", "Windows の PATH")
    def test_the_folder_is_added_to_the_user_path_once(self):
        self.releases.publish(self.target, "0.2.0")
        put_user_paths("%USERPROFILE%\\q7xk2mvp")
        self.machine.install()
        self.machine.install()

        self.assertEqual(user_paths(), f"%USERPROFILE%\\q7xk2mvp;{self.machine.installed_dir(self.target)}")


if __name__ == "__main__":
    unittest.main()
