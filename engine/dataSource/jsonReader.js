import fs from "fs";

export default class JsonReader {
    static getData(path) {
        return JSON.parse(fs.readFileSync(path, "utf-8"));
    }
}