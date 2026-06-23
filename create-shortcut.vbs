Set WshShell = CreateObject("WScript.Shell")
desktopPath = WshShell.SpecialFolders("Desktop")
Set shortcut = WshShell.CreateShortcut(desktopPath & "\首连电气.lnk")
shortcut.TargetPath = "C:\Users\陶坤\Desktop\首连电气网站\启动网站.bat"
shortcut.WorkingDirectory = "C:\Users\陶坤\Desktop\首连电气网站"
shortcut.Description = "杭州首连电气有限公司官网"
shortcut.Save()
WScript.Echo "Shortcut created on Desktop"
