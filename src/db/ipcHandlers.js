import { ipcMain } from "electron";

export default function setUpHandlers(db) {
    ipcMain.handle("tasks:add", (_, title) => db.addTask(title));
    ipcMain.handle("tasks:delete", (_, id) => db.deleteTask(id));
    ipcMain.handle("tasks:complete", (_, params) => db.markComplete(params));
    ipcMain.handle("tasks:getAll", () => db.getAllTasks());
} 