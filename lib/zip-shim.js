// `zipfile` (~0.5.5) is an abandoned native module that doesn't build
// against modern V8 (its `v8::Object::Set()` call sites predate V8's
// current signature). millstone only ever uses two things from it --
// listing entry names and extracting one entry to a path on disk -- so
// this wraps the pure-JS `adm-zip` behind that same narrow surface
// instead of pulling in a second native dependency.
var AdmZip = require('adm-zip');
var fs = require('fs');

function ZipFile(filepath) {
    this._zip = new AdmZip(filepath);
    this._entries = this._zip.getEntries();
    this.names = this._entries.map(function(entry) { return entry.entryName; });
}

ZipFile.prototype.copyFile = function(name, dest, callback) {
    var entry = this._entries.filter(function(e) { return e.entryName === name; })[0];
    if (!entry) {
        return callback(new Error("No such entry in zip: '" + name + "'"));
    }
    var buffer;
    try {
        buffer = this._zip.readFile(entry);
    } catch (err) {
        return callback(err);
    }
    fs.writeFile(dest, buffer, callback);
};

module.exports.ZipFile = ZipFile;
