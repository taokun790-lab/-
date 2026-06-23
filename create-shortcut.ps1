$WScriptShell = New-Object -ComObject WScript.Shell
$Shortcut = $WScriptShell.CreateShortcut("$env:USERPROFILE\Desktop\首连电气.lnk")
$Shortcut.TargetPath = "C:\Users\陶坤\Desktop\首连电气网站\启动网站.bat"
$Shortcut.WorkingDirectory = "C:\Users\陶坤\Desktop\首连电气网站"
$Shortcut.IconLocation = "imageres.dll,70"
$Shortcut.Description = "杭州首连电气有限公司官网"
$Shortcut.Save()
Write-Host "Desktop shortcut created successfully"
