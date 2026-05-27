import { readJson, writeJson } from "./store-service.js";

export function getArchiveData() {
    const storageJson = readJson("archive");
    if(storageJson == undefined) {
        this.addEmptyinfoText();
        return;
    }

    const rawData = Object.values(readJson("archive"));
    let data = {};
    console.log(rawData);
    
    rawData.forEach(element => {
        if(element.completed == false) {
        return;
        }
        const novelName = element.novelName;
        console.log(element);
        if(data[novelName] == null) {
        data[novelName] = [];
        }
        delete element["novelName"];
        data[novelName].push(element);
    });

    console.log(data);

    return data;
}