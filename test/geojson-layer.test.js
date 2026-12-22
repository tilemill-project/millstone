var fs = require('fs');
var path = require('path');
var assert = require('assert');

// switch to 'development' for more verbose logging
process.env.NODE_ENV = 'production'
var millstone = require('../lib/millstone');
var tests = module.exports = {};
var rm = require('./support.js').rm;

var cache = '/tmp/millstone-test';

beforeEach(function(){
    rm(cache);

    try {
        fs.mkdirSync(cache, 0777);
    } catch (e) {}
});

it('ignores a stale saved `layer` name on a GeoJSON datasource and looks it up by index instead', function(done) {
    var mml = JSON.parse(fs.readFileSync(path.join(__dirname, 'geojson-layer/project.mml')));

    var options = {
        mml: mml,
        base: path.join(__dirname, 'geojson-layer'),
        cache: cache
    };

    millstone.resolve(options, function(err, resolved) {
        assert.equal(err, undefined, err);
        var layer = resolved.Layer.filter(function(l) { return l.name === 'stale-layer-name'; })[0];
        assert.equal(layer.Datasource.layer, undefined);
        assert.equal(layer.Datasource.layer_by_index, 0);
        done();
    });
});
