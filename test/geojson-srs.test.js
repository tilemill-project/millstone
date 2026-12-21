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

it('defaults a GeoJSON layer with no `crs` member to WGS84', function(done) {
    var mml = JSON.parse(fs.readFileSync(path.join(__dirname, 'geojson-srs/project.mml')));

    var options = {
        mml: mml,
        base: path.join(__dirname, 'geojson-srs'),
        cache: cache
    };

    millstone.resolve(options, function(err, resolved) {
        assert.equal(err, undefined, err);
        var layer = resolved.Layer.filter(function(l) { return l.name === 'no-crs'; })[0];
        assert.equal(layer.srs, '+proj=longlat +ellps=WGS84 +datum=WGS84 +no_defs');
        done();
    });
});

it('resolves a GeoJSON layer\'s explicit `crs` member', function(done) {
    var mml = JSON.parse(fs.readFileSync(path.join(__dirname, 'geojson-srs/project.mml')));

    var options = {
        mml: mml,
        base: path.join(__dirname, 'geojson-srs'),
        cache: cache
    };

    millstone.resolve(options, function(err, resolved) {
        assert.equal(err, undefined, err);
        var layer = resolved.Layer.filter(function(l) { return l.name === 'with-crs'; })[0];
        assert.equal(layer.srs, 'urn:ogc:def:crs:EPSG::4326');
        done();
    });
});
