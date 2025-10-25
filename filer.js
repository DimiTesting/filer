const file = require('node:fs/promises');

(async () => {

    const CREATE_FILE = "create a file";
    const ADD_TO_FILE = "add to a file";
    const RENAME_FILE = "rename a file";
    const DELETE_FILE = "delete a file";  

    const watcher = file.watch('./command.txt');

    console.log("If you have finished enter 0 in command file and press save:")

    for await(const event of watcher) {
        try {
            if(event.eventType === "change") {
                const commandFile = await file.open('./command.txt');
                for await (const line of commandFile.readLines()) {
                    if(line === "0") {return}
                    const commandNameArray = line.split(" ");
                    const name = commandNameArray.pop();
                    const commandName = commandNameArray.join(" ");
                    if(commandName === CREATE_FILE)
                    {
                        try {
                            const newFile = await file.open(name, 'w');
                            await newFile.close();
                            console.log(`New file has been opened with a name ${name}`);
                        } catch (error) {
                            console.log(error);
                        }
                    }
                    if(commandName === DELETE_FILE)
                    {
                        try {
                            const existingFile = await file.unlink(`${name}`);
                            console.log(`${name} has been deleted`);
                        } catch (error) {
                            console.log(error);
                        }
                    }  
                    if(commandName.startsWith(ADD_TO_FILE))
                    {
                        try {
                            const parts = line.split(" ");
                            const fileName = parts[4];
                            const content = parts.slice(5).join(" ");
                            await file.writeFile(fileName, content +  "\n", { flag: 'a' });

                            console.log(`Added "${content}" to ${fileName}`);
                        } catch (error) {
                            console.log(error)
                        }
                    }         
                    if(commandName.startsWith(RENAME_FILE))
                    {
                        try {
                            const parts = line.split(" ");
                            const currentFileName = parts[3];
                            const newFileNmae = parts.pop();
                            await file.rename(currentFileName, newFileNmae)
                            console.log(`Renamed "${currentFileName}" to ${newFileNmae}`);
                        } catch (error) {
                            console.log(error)
                        }
                    }                                                    
                }    
            }
        } catch (error) {
            console.log(error);
        }
    }

})();

