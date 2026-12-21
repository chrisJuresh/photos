"""Opens the Windows folder dialog and prints what was chosen, or nothing.

A program of its own because the dialog needs the main thread of its process.
"""

import ctypes
import sys
import tkinter
from tkinter import filedialog

if __name__ == "__main__":
    ctypes.windll.shcore.SetProcessDpiAwareness(1)
    sys.stdout.reconfigure(encoding="utf-8")
    root = tkinter.Tk()
    root.withdraw()
    root.attributes("-topmost", True)  # else it opens behind the browser
    print(filedialog.askdirectory(parent=root, title="Choose a folder of photos", mustexist=True))
