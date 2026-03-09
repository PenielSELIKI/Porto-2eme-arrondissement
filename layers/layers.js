var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Parcelleporto_1 = new ol.format.GeoJSON();
var features_Parcelleporto_1 = format_Parcelleporto_1.readFeatures(json_Parcelleporto_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Parcelleporto_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Parcelleporto_1.addFeatures(features_Parcelleporto_1);
var lyr_Parcelleporto_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Parcelleporto_1, 
                style: style_Parcelleporto_1,
                popuplayertitle: 'Parcelle porto',
                interactive: true,
                title: '<img src="styles/legend/Parcelleporto_1.png" /> Parcelle porto'
            });
var format_Porto_2 = new ol.format.GeoJSON();
var features_Porto_2 = format_Porto_2.readFeatures(json_Porto_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Porto_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Porto_2.addFeatures(features_Porto_2);
var lyr_Porto_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Porto_2, 
                style: style_Porto_2,
                popuplayertitle: 'Porto',
                interactive: true,
                title: '<img src="styles/legend/Porto_2.png" /> Porto'
            });
var format_HYD_CONDUITE_EAU_3 = new ol.format.GeoJSON();
var features_HYD_CONDUITE_EAU_3 = format_HYD_CONDUITE_EAU_3.readFeatures(json_HYD_CONDUITE_EAU_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_HYD_CONDUITE_EAU_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HYD_CONDUITE_EAU_3.addFeatures(features_HYD_CONDUITE_EAU_3);
var lyr_HYD_CONDUITE_EAU_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HYD_CONDUITE_EAU_3, 
                style: style_HYD_CONDUITE_EAU_3,
                popuplayertitle: 'HYD_CONDUITE_EAU',
                interactive: true,
                title: '<img src="styles/legend/HYD_CONDUITE_EAU_3.png" /> HYD_CONDUITE_EAU'
            });
var format_Route_4 = new ol.format.GeoJSON();
var features_Route_4 = format_Route_4.readFeatures(json_Route_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Route_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Route_4.addFeatures(features_Route_4);
var lyr_Route_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Route_4, 
                style: style_Route_4,
                popuplayertitle: 'Route',
                interactive: true,
                title: '<img src="styles/legend/Route_4.png" /> Route'
            });
var format_ADM_AIRE_PROTEGEE_SURFACIQUE_5 = new ol.format.GeoJSON();
var features_ADM_AIRE_PROTEGEE_SURFACIQUE_5 = format_ADM_AIRE_PROTEGEE_SURFACIQUE_5.readFeatures(json_ADM_AIRE_PROTEGEE_SURFACIQUE_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ADM_AIRE_PROTEGEE_SURFACIQUE_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ADM_AIRE_PROTEGEE_SURFACIQUE_5.addFeatures(features_ADM_AIRE_PROTEGEE_SURFACIQUE_5);
var lyr_ADM_AIRE_PROTEGEE_SURFACIQUE_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ADM_AIRE_PROTEGEE_SURFACIQUE_5, 
                style: style_ADM_AIRE_PROTEGEE_SURFACIQUE_5,
                popuplayertitle: 'ADM_AIRE_PROTEGEE_SURFACIQUE',
                interactive: true,
                title: '<img src="styles/legend/ADM_AIRE_PROTEGEE_SURFACIQUE_5.png" /> ADM_AIRE_PROTEGEE_SURFACIQUE'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_Parcelleporto_1.setVisible(true);lyr_Porto_2.setVisible(true);lyr_HYD_CONDUITE_EAU_3.setVisible(true);lyr_Route_4.setVisible(true);lyr_ADM_AIRE_PROTEGEE_SURFACIQUE_5.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Parcelleporto_1,lyr_Porto_2,lyr_HYD_CONDUITE_EAU_3,lyr_Route_4,lyr_ADM_AIRE_PROTEGEE_SURFACIQUE_5];
lyr_Parcelleporto_1.set('fieldAliases', {'id': 'id', 'Sperficie': 'Sperficie', 'Ilot': 'Ilot', 'Usager': 'Usager', });
lyr_Porto_2.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'ARROND_L': 'ARROND_L', 'ARROND_C': 'ARROND_C', 'ARROND_L_A': 'ARROND_L_A', 'DENSITE': 'DENSITE', 'Z_PROJET_C': 'Z_PROJET_C', 'pop': 'pop', 'km': 'km', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_HYD_CONDUITE_EAU_3.set('fieldAliases', {'Type': 'Type', 'Source': 'Source', 'SHAPE_Leng': 'SHAPE_Leng', });
lyr_Route_4.set('fieldAliases', {});
lyr_ADM_AIRE_PROTEGEE_SURFACIQUE_5.set('fieldAliases', {'Type': 'Type', 'Nom_AP': 'Nom_AP', 'Nom_50K': 'Nom_50K', 'Nom_200K': 'Nom_200K', 'Nom_ENQ': 'Nom_ENQ', 'Autre_Nom': 'Autre_Nom', 'Source': 'Source', 'Commentair': 'Commentair', 'Nom_600K': 'Nom_600K', 'Nom_PROP': 'Nom_PROP', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_Parcelleporto_1.set('fieldImages', {'id': 'TextEdit', 'Sperficie': 'TextEdit', 'Ilot': 'TextEdit', 'Usager': 'TextEdit', });
lyr_Porto_2.set('fieldImages', {'OBJECTID_1': 'TextEdit', 'ARROND_L': 'TextEdit', 'ARROND_C': 'TextEdit', 'ARROND_L_A': 'TextEdit', 'DENSITE': 'TextEdit', 'Z_PROJET_C': 'TextEdit', 'pop': 'TextEdit', 'km': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_HYD_CONDUITE_EAU_3.set('fieldImages', {'Type': 'TextEdit', 'Source': 'TextEdit', 'SHAPE_Leng': 'TextEdit', });
lyr_Route_4.set('fieldImages', {});
lyr_ADM_AIRE_PROTEGEE_SURFACIQUE_5.set('fieldImages', {'Type': '', 'Nom_AP': '', 'Nom_50K': '', 'Nom_200K': '', 'Nom_ENQ': '', 'Autre_Nom': '', 'Source': '', 'Commentair': '', 'Nom_600K': '', 'Nom_PROP': '', 'SHAPE_Leng': '', 'SHAPE_Area': '', });
lyr_Parcelleporto_1.set('fieldLabels', {'id': 'inline label - visible with data', 'Sperficie': 'inline label - visible with data', 'Ilot': 'inline label - visible with data', 'Usager': 'inline label - visible with data', });
lyr_Porto_2.set('fieldLabels', {'OBJECTID_1': 'no label', 'ARROND_L': 'no label', 'ARROND_C': 'no label', 'ARROND_L_A': 'no label', 'DENSITE': 'no label', 'Z_PROJET_C': 'no label', 'pop': 'no label', 'km': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_HYD_CONDUITE_EAU_3.set('fieldLabels', {'Type': 'no label', 'Source': 'no label', 'SHAPE_Leng': 'no label', });
lyr_Route_4.set('fieldLabels', {});
lyr_ADM_AIRE_PROTEGEE_SURFACIQUE_5.set('fieldLabels', {'Type': 'no label', 'Nom_AP': 'no label', 'Nom_50K': 'no label', 'Nom_200K': 'no label', 'Nom_ENQ': 'no label', 'Autre_Nom': 'no label', 'Source': 'no label', 'Commentair': 'no label', 'Nom_600K': 'no label', 'Nom_PROP': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_ADM_AIRE_PROTEGEE_SURFACIQUE_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});