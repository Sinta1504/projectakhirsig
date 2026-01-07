var wms_layers = [];
var baseLayer = new ol.layer.Group({
    'title': '',
    layers: [
new ol.layer.Tile({
    'title': 'OSM',
    'type': 'base',
    source: new ol.source.OSM()
})
]
});
var format_Jumlah_Penyandang_Disabilitas_Rembang_0 = new ol.format.GeoJSON();
var features_Jumlah_Penyandang_Disabilitas_Rembang_0 = format_Jumlah_Penyandang_Disabilitas_Rembang_0.readFeatures(json_Jumlah_Penyandang_Disabilitas_Rembang_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jumlah_Penyandang_Disabilitas_Rembang_0 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_Jumlah_Penyandang_Disabilitas_Rembang_0.addFeatures(features_Jumlah_Penyandang_Disabilitas_Rembang_0);var lyr_Jumlah_Penyandang_Disabilitas_Rembang_0 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_Jumlah_Penyandang_Disabilitas_Rembang_0, 
                style: style_Jumlah_Penyandang_Disabilitas_Rembang_0,
    title: 'Jumlah_Penyandang_Disabilitas_Rembang<br />\
    <img src="styles/legend/Jumlah_Penyandang_Disabilitas_Rembang_0_0.png" /> 0-15   (Rendah)<br />\
    <img src="styles/legend/Jumlah_Penyandang_Disabilitas_Rembang_0_1.png" /> 16-25 (Sedang)<br />\
    <img src="styles/legend/Jumlah_Penyandang_Disabilitas_Rembang_0_2.png" /> 26-34 (Tinggi)<br />'
        });

lyr_Jumlah_Penyandang_Disabilitas_Rembang_0.setVisible(true);
var layersList = [baseLayer,lyr_Jumlah_Penyandang_Disabilitas_Rembang_0];
lyr_Jumlah_Penyandang_Disabilitas_Rembang_0.set('fieldAliases', {'WADMKC': 'WADMKC', 'jumlah ds': 'jumlah ds', });
lyr_Jumlah_Penyandang_Disabilitas_Rembang_0.set('fieldImages', {'WADMKC': 'TextEdit', 'jumlah ds': 'TextEdit', });
lyr_Jumlah_Penyandang_Disabilitas_Rembang_0.set('fieldLabels', {'WADMKC': 'no label', 'jumlah ds': 'no label', });
lyr_Jumlah_Penyandang_Disabilitas_Rembang_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});