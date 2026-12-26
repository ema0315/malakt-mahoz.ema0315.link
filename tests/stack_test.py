import os
import subprocess
import tempfile
import unittest
from pathlib import Path

SCRIPTS = Path(__file__).resolve().parent.parent / "scripts"
REPO = "q7xk2mvp/zr8w3n"
FIRST = "stack-1a2b3c4d"

GH = """#!/bin/sh
echo "$*" >>"$GH_LOG"
case "$*" in
*check-runs*) printf 'site\\t%s\\n' "$CHECK" ;;
*base=stack*per_page*) echo 8 ;;
*.head.ref*) git branch --show-current ;;
*.object.sha*) git rev-parse "origin/$STACK" ;;
*.title*) echo k3vd ;;
esac
"""


class StackTest(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.root = Path(folder.name)
        self.work = self.root / "work"
        self.log = self.root / "calls"
        gh = self.root / "bin" / "gh"
        gh.parent.mkdir()
        gh.write_text(GH)
        gh.chmod(0o755)
        self.env = {
            **os.environ,
            "PATH": f"{gh.parent}{os.pathsep}{os.environ['PATH']}",
            "GIT_CONFIG_GLOBAL": os.devnull,
            "GIT_CONFIG_SYSTEM": os.devnull,
            "GH_LOG": str(self.log),
            "GITHUB_REPOSITORY": REPO,
            "SITE_REPO": REPO,
            "SITE_STACK_WAIT": "0",
            "SITE_CHECK_WAIT": "0",
            "SITE_CHECK_TRIES": "2",
            "STACK": FIRST,
            "CHECK": "success",
        }
        for who in ("AUTHOR", "COMMITTER"):
            self.env[f"GIT_{who}_NAME"] = "q7xk2mvp"
            self.env[f"GIT_{who}_EMAIL"] = "q7xk2mvp@q7xk2mvp.example"
        subprocess.run(["git", "init", "-q", "--bare", "-b", "main", self.root / "origin"], check=True, env=self.env)
        subprocess.run(["git", "init", "-q", "-b", "main", self.work], check=True, env=self.env)
        self.git("remote", "add", "origin", str(self.root / "origin"))
        self.commit("m4tr")
        self.git("push", "-q", "origin", "main", f"main:{FIRST}")

    def git(self, *args):
        return subprocess.run(
            ["git", *args], cwd=self.work, env=self.env, check=True, capture_output=True, text=True
        ).stdout.strip()

    def commit(self, name):
        (self.work / name).write_text(name)
        self.git("add", "-A")
        self.git("commit", "-q", "-m", name)

    def stack(self, name):
        self.commit(name)
        self.git("push", "-q", "origin", f"HEAD:{FIRST}")

    def run_script(self, name, *args, **env):
        self.log.write_text("")
        done = subprocess.run(
            ["sh", SCRIPTS / name, *args], cwd=self.work, env={**self.env, **env}, capture_output=True, text=True
        )
        return done.returncode, self.log.read_text().splitlines()

    def branches(self):
        lines = self.git("ls-remote", "origin", "refs/heads/*").splitlines()
        return {ref.removeprefix("refs/heads/"): sha for sha, ref in (line.split("\t") for line in lines)}

    def test_landing_moves_main_renews_the_stack_and_deploys_once(self):
        before = self.branches()["main"]
        self.stack("k3vd")
        code, calls = self.run_script("stack-land.sh")
        self.assertEqual(code, 0)
        branches = self.branches()
        [name] = [name for name in branches if name != "main"]
        self.assertRegex(name, "^stack-[0-9a-f]{8}$")
        self.assertNotEqual(name, FIRST)
        self.assertEqual(branches["main"], branches[name])
        self.git("fetch", "-q", "origin")
        self.assertEqual(self.git("rev-parse", "origin/main^1", "origin/main^2").split(), [before, self.git("rev-parse", "HEAD")])
        self.assertEqual(self.git("diff", "origin/main", "HEAD"), "")
        self.assertEqual(
            self.git("log", "-1", "--first-parent", "--format=%H", "origin/main", "--", "k3vd"), branches["main"]
        )
        self.assertIn(f"api -X PATCH repos/{REPO}/pulls/8 -f base={name} --jq .number", calls)
        self.assertEqual(
            [call for call in calls if "dispatches" in call],
            [f"api -X POST repos/{REPO}/actions/workflows/deploy.yml/dispatches -f ref=main"],
        )

    def test_a_stack_whose_ci_failed_was_cancelled_or_is_still_running_does_not_land(self):
        self.stack("k3vd")
        before = self.branches()
        for check in ("failure", "cancelled", "waiting"):
            code, calls = self.run_script("stack-land.sh", CHECK=check)
            self.assertNotEqual(code, 0)
            self.assertFalse([call for call in calls if "dispatches" in call])
            self.assertEqual(self.branches(), before)

    def test_landing_an_empty_stack_changes_nothing(self):
        before = self.branches()
        self.assertEqual(self.run_script("stack-land.sh"), (0, []))
        self.assertEqual(self.branches(), before)

    def test_stacking_takes_in_the_stack_and_squashes_the_pull_request(self):
        self.stack("k3vd")
        self.git("checkout", "-q", "-b", "w8pz", "HEAD~1")
        self.commit("w8pz")
        code, calls = self.run_script("stack.sh", "7")
        self.assertEqual(code, 0)
        head = self.branches()["w8pz"]
        self.git("merge-base", "--is-ancestor", f"origin/{FIRST}", head)
        self.assertIn(f"api -X PATCH repos/{REPO}/pulls/7 -f base={FIRST} --jq .number", calls)
        self.assertIn(
            f"api -X PUT repos/{REPO}/pulls/7/merge -f merge_method=squash -f sha={head}"
            " -f commit_title=k3vd (#7) -f commit_message= --jq .message",
            calls,
        )


if __name__ == "__main__":
    unittest.main()
