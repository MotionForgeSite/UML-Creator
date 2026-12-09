; NSIS installer hooks (bundle.windows.nsis.installerHooks).

; .motionforge and .motionforge files get the document icon instead of the app icon. The file
; class is the association name in tauri.conf.json; uninstalling removes it.
!macro NSIS_HOOK_POSTINSTALL
  WriteRegStr SHCTX "Software\Classes\motionforgeUML Diagram\DefaultIcon" "" "$\"$INSTDIR\icons\motionforgeuml-file.ico$\""
  !insertmacro UPDATEFILEASSOC
!macroend
