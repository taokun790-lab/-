Set WshShell = CreateObject("WScript.Shell")
Set FSO = CreateObject("Scripting.FileSystemObject")
currentDir = FSO.GetParentFolderName(WScript.ScriptFullName)

' Check if already running
Set objWMIService = GetObject("winmgmts:\\.\root\cimv2")
Set colItems = objWMIService.ExecQuery("SELECT * FROM Win32_Process WHERE CommandLine LIKE '%next dev%' AND Name LIKE '%node.exe%'")

If colItems.Count = 0 Then
    WshShell.Run "cmd /c cd /d """ & currentDir & """ && npm run dev", 0, False
    WScript.Sleep 5000
End If

WshShell.Run "http://localhost:3000"
