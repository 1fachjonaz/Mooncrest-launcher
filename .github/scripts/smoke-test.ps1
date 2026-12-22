# Installs the built setup, starts the installed app and takes a screenshot.
# Runs on the GitHub build machine only.
$ErrorActionPreference = 'Stop'
if (-not $env:GITHUB_ACTIONS) { throw 'This script installs software and is meant for GitHub Actions only.' }

$setups = @(Get-ChildItem 'src-tauri/target/release/bundle/nsis/*-setup.exe')
if ($setups.Count -ne 1) { throw "Expected one setup file, found $($setups.Count)." }

$install = Start-Process $setups[0].FullName -ArgumentList '/S' -Wait -PassThru
if ($install.ExitCode -ne 0) { throw "The setup failed with exit code $($install.ExitCode)." }

$exe = Join-Path $env:LOCALAPPDATA 'MoonCrest Launcher Dev/mooncrest-launcher.exe'
if (-not (Test-Path $exe)) { throw "The app was not installed at $exe." }

$app = Start-Process $exe -PassThru
$deadline = (Get-Date).AddSeconds(60)
do {
    Start-Sleep -Seconds 1
    $app.Refresh()
    if ($app.HasExited) { throw "The app closed on its own with exit code $($app.ExitCode)." }
} until ($app.MainWindowHandle -ne 0 -or (Get-Date) -gt $deadline)
if ($app.MainWindowHandle -eq 0) { throw 'No window appeared within 60 seconds.' }
Write-Host "Window is open: $($app.MainWindowTitle)"

# The page inside the window needs a moment to load.
Start-Sleep -Seconds 8
Add-Type -AssemblyName System.Windows.Forms, System.Drawing
$bounds = [System.Windows.Forms.Screen]::PrimaryScreen.Bounds
$image = [System.Drawing.Bitmap]::new($bounds.Width, $bounds.Height)
$graphics = [System.Drawing.Graphics]::FromImage($image)
$graphics.CopyFromScreen($bounds.Location, [System.Drawing.Point]::Empty, $bounds.Size)
New-Item -ItemType Directory -Force smoke | Out-Null
$image.Save((Join-Path (Get-Location) 'smoke/window.png'))

# A second start must hand over to the running window and exit.
$second = Start-Process $exe -PassThru
if (-not $second.WaitForExit(15000)) { throw 'A second instance kept running.' }
$app.Refresh()
if ($app.HasExited) { throw 'The first instance closed when the app was started again.' }
Write-Host 'Second start was handed over to the running window.'

# Closing the window must end the app.
$null = $app.CloseMainWindow()
if (-not $app.WaitForExit(15000)) { throw 'The app kept running after its window was closed.' }
Write-Host 'The app closed cleanly.'
