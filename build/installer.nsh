# electron-builder unpins the taskbar icon on a manual reinstall when the directory can be changed.
# The directory page is already built here, so undefining the flag only restores "keep shortcuts"
# (which still recreates them if the app moves to another folder).
!macro customHeader
  !undef allowToChangeInstallationDirectory
!macroend
