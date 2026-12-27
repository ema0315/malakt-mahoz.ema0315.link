& {
    $ErrorActionPreference = 'Stop'
    $ProgressPreference = 'SilentlyContinue'
    [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12

    $japanese = [Globalization.CultureInfo]::CurrentUICulture.TwoLetterISOLanguageName -eq 'ja'

    function Say([string]$en, [string]$ja) {
        if ($japanese) { Write-Host $ja } else { Write-Host $en }
    }

    function Fail([string]$en, [string]$ja) {
        if ($japanese) { throw "Malakt Mahoz をインストールできませんでした。$ja" }
        throw "Could not install Malakt Mahoz. $en"
    }

    $api = $env:MALAKT_MAHOZ_RELEASE_API
    if (-not $api) { $api = 'https://api.github.com/repos/ema0315/malakt-mahoz/releases/latest' }

    $arch = $env:PROCESSOR_ARCHITEW6432
    if (-not $arch) { $arch = $env:PROCESSOR_ARCHITECTURE }
    if ($arch -ne 'AMD64' -and $arch -ne 'ARM64') { Fail "There is no app for $arch." "$arch 用のアプリはありません。" }

    $headers = @{ Accept = 'application/vnd.github+json'; 'User-Agent' = 'malakt-mahoz-install' }
    try {
        $release = Invoke-RestMethod -Uri $api -Headers $headers -UseBasicParsing
    } catch {
        Fail "The latest release could not be fetched from $api. $($_.Exception.Message)" "最新のリリースを $api から取得できませんでした。$($_.Exception.Message)"
    }
    $tag = [string]$release.tag_name
    if (-not $tag) { Fail "The response from $api has no version." "$api の応答にバージョンがありません。" }
    $version = $tag -replace '^v', ''
    $name = "malakt-mahoz-v$version-windows-x86_64"
    $archive = "$name.zip"
    $archiveAsset = $release.assets | Where-Object { $_.name -eq $archive } | Select-Object -First 1
    $sumsAsset = $release.assets | Where-Object { $_.name -eq 'SHA256SUMS' } | Select-Object -First 1
    if (-not $archiveAsset) { Fail "$tag does not contain $archive." "$tag に $archive がありません。" }
    if (-not $sumsAsset) { Fail "$tag does not contain SHA256SUMS." "$tag に SHA256SUMS がありません。" }

    $tmp = Join-Path ([IO.Path]::GetTempPath()) ("malakt-mahoz-install-" + [guid]::NewGuid().ToString('N'))
    New-Item -ItemType Directory -Path $tmp | Out-Null
    try {
        Say "Downloading $archive from $tag." "$tag の $archive をダウンロードしています。"
        $zip = Join-Path $tmp $archive
        $sums = Join-Path $tmp 'SHA256SUMS'
        try {
            Invoke-WebRequest -Uri $archiveAsset.browser_download_url -OutFile $zip -UseBasicParsing
            Invoke-WebRequest -Uri $sumsAsset.browser_download_url -OutFile $sums -UseBasicParsing
        } catch {
            Fail "The files of $tag could not be downloaded. $($_.Exception.Message)" "$tag のファイルをダウンロードできませんでした。$($_.Exception.Message)"
        }

        $expected = Get-Content -Path $sums | ForEach-Object {
            $parts = $_.Trim() -split '\s+', 2
            if ($parts.Count -eq 2 -and $parts[1].TrimStart('*') -eq $archive) { $parts[0].ToLowerInvariant() }
        } | Select-Object -First 1
        if (-not $expected) { Fail "SHA256SUMS has no hash for $archive." "SHA256SUMS に $archive のハッシュがありません。" }
        $stream = [IO.File]::OpenRead($zip)
        try {
            $actual = -join ([Security.Cryptography.SHA256]::Create().ComputeHash($stream) | ForEach-Object { $_.ToString('x2') })
        } finally {
            $stream.Dispose()
        }
        if ($actual -ne $expected) { Fail "The hash of $archive does not match SHA256SUMS." "$archive のハッシュが SHA256SUMS と一致しません。" }

        Add-Type -AssemblyName System.IO.Compression.FileSystem
        try {
            [IO.Compression.ZipFile]::ExtractToDirectory($zip, $tmp)
        } catch {
            Fail "$archive could not be extracted. $($_.Exception.Message)" "$archive を展開できませんでした。$($_.Exception.Message)"
        }
        $exe = Join-Path (Join-Path $tmp $name) 'malakt-mahoz.exe'
        if (-not (Test-Path -LiteralPath $exe)) { Fail "$archive does not contain malakt-mahoz.exe." "$archive に malakt-mahoz.exe がありません。" }

        $dir = $env:MALAKT_MAHOZ_DIR
        if (-not $dir) { $dir = Join-Path $env:LOCALAPPDATA 'Programs\Malakt Mahoz' }
        New-Item -ItemType Directory -Path $dir -Force | Out-Null
        $target = Join-Path $dir 'malakt-mahoz.exe'
        foreach ($file in @('malakt', 'malakt.exe', 'malakt-mahoz', 'malakt-mahoz.com', 'malakt-mahoz.exe')) {
            $source = Join-Path (Join-Path $tmp $name) $file
            if (-not (Test-Path -LiteralPath $source)) { continue }
            $place = Join-Path $dir $file
            $incoming = Join-Path $dir ".$file.new"
            $outgoing = $null
            foreach ($suffix in @('old', 'old2', 'old3')) {
                $old = Join-Path $dir ".$file.$suffix"
                Remove-Item -LiteralPath $old -Force -ErrorAction SilentlyContinue
                if (-not $outgoing -and -not (Test-Path -LiteralPath $old)) { $outgoing = $old }
            }
            if (-not $outgoing) { Fail "The previous version of $place could not be removed. Close Malakt Mahoz, run malakt stop and try again." "$place の前のバージョンを削除できませんでした。Malakt Mahoz を閉じ、malakt stop を実行してから、もう一度実行してください。" }
            Copy-Item -LiteralPath $source -Destination $incoming -Force
            if (Test-Path -LiteralPath $place) { Move-Item -LiteralPath $place -Destination $outgoing }
            Move-Item -LiteralPath $incoming -Destination $place
            if (Test-Path -LiteralPath $outgoing) {
                try { Remove-Item -LiteralPath $outgoing -Force } catch { Say "The previous version $outgoing is still running and is removed the next time Malakt Mahoz starts." "実行中の前のバージョン $outgoing は、次に Malakt Mahoz を起動したときに削除されます。" }
            }
        }

        $key = [Microsoft.Win32.Registry]::CurrentUser.CreateSubKey('Environment')
        try {
            $paths = [string]$key.GetValue('Path', '', [Microsoft.Win32.RegistryValueOptions]::DoNotExpandEnvironmentNames)
            if (($paths -split ';') -notcontains $dir) {
                $joined = (@($paths.TrimEnd(';'), $dir) | Where-Object { $_ }) -join ';'
                $key.SetValue('Path', $joined, [Microsoft.Win32.RegistryValueKind]::ExpandString)
                [Environment]::SetEnvironmentVariable('MALAKT_MAHOZ_PATH_ADDED', $null, 'User')
            }
        } finally {
            $key.Dispose()
        }
        if (($env:Path -split ';') -notcontains $dir) { $env:Path = "$env:Path;$dir" }

        $programs = Join-Path $env:APPDATA 'Microsoft\Windows\Start Menu\Programs'
        New-Item -ItemType Directory -Path $programs -Force | Out-Null
        $shortcut = (New-Object -ComObject WScript.Shell).CreateShortcut((Join-Path $programs 'Malakt Mahoz.lnk'))
        $shortcut.TargetPath = $target
        $shortcut.WorkingDirectory = $dir
        $shortcut.Save()

        Say "Installed $tag to $target. Open Malakt Mahoz from the Start menu." "$tag を $target にインストールしました。スタートメニューの Malakt Mahoz から起動できます。"
        if (Test-Path -LiteralPath (Join-Path $dir 'malakt.exe')) { Say "Run malakt to open the TUI." "TUI は malakt で起動できます。" }
    } finally {
        Remove-Item -LiteralPath $tmp -Recurse -Force -ErrorAction SilentlyContinue
    }
}
