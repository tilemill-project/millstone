# millstone

[millstone](https://github.com/tilemill-project/millstone) is maintained
here, under the [tilemill-project](https://github.com/tilemill-project)
organization, as a dependency of [TileMill](https://github.com/tilemill-project/tilemill).
It was originally written by Mapbox; this fork is no longer tied to
[Mapbox's own millstone](https://github.com/mapbox/millstone) (unmaintained
since 2019) or its release history -- versions here follow their own
numbering going forward. Issues and pull requests belong on this repo.

As of [carto 0.2.0](https://github.com/mapbox/carto), the Carto module expects
all datasources and resources to be localized - remote references like
URLs and providers are not downloaded when maps are rendered.

Millstone now contains this logic - it provides two functions,
`resolve` and `flush`. Resolve takes an MML file and returns a localized
version, and `flush` can be used to clear the cache of a specific resource.

## Authors

* Will White
* Dmitri Gaskin
* Young Hahn
* Konstantin Kaefer
* Tom MacWright
