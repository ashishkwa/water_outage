var wms_layers = [];


        var lyr_GoogleMaps_0 = new ol.layer.Tile({
            'title': 'Google Maps',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleSatelliteHybrid_1 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_SectionBoundary_2 = new ol.format.GeoJSON();
var features_SectionBoundary_2 = format_SectionBoundary_2.readFeatures(json_SectionBoundary_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SectionBoundary_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SectionBoundary_2.addFeatures(features_SectionBoundary_2);
var lyr_SectionBoundary_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SectionBoundary_2, 
                style: style_SectionBoundary_2,
                popuplayertitle: 'Section Boundary',
                interactive: true,
                title: '<img src="styles/legend/SectionBoundary_2.png" /> Section Boundary'
            });
var format_PL_premo_outage1_3 = new ol.format.GeoJSON();
var features_PL_premo_outage1_3 = format_PL_premo_outage1_3.readFeatures(json_PL_premo_outage1_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PL_premo_outage1_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PL_premo_outage1_3.addFeatures(features_PL_premo_outage1_3);
var lyr_PL_premo_outage1_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PL_premo_outage1_3, 
                style: style_PL_premo_outage1_3,
                popuplayertitle: 'PL_premo_outage1',
                interactive: true,
                title: '<img src="styles/legend/PL_premo_outage1_3.png" /> PL_premo_outage1'
            });
var format_PipeBreakWorkBase_4 = new ol.format.GeoJSON();
var features_PipeBreakWorkBase_4 = format_PipeBreakWorkBase_4.readFeatures(json_PipeBreakWorkBase_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PipeBreakWorkBase_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PipeBreakWorkBase_4.addFeatures(features_PipeBreakWorkBase_4);
var lyr_PipeBreakWorkBase_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PipeBreakWorkBase_4, 
                style: style_PipeBreakWorkBase_4,
                popuplayertitle: 'Pipe Break Work Base',
                interactive: true,
    title: 'Pipe Break Work Base<br />\
    <img src="styles/legend/PipeBreakWorkBase_4_0.png" /> 	CWSS to Nattika Firka - Mace.of 700mm Gravity Main From Vellani to CV Centre<br />\
    <img src="styles/legend/PipeBreakWorkBase_4_1.png" /> 	CWSS to Nattika Firkka - Mace .of  500mm Premo Gravity main From CV Centre to Sethukulam<br />\
    <img src="styles/legend/PipeBreakWorkBase_4_2.png" /> 400 mm primo gravity main leak rectification  in Perinjanam panchayath<br />\
    <img src="styles/legend/PipeBreakWorkBase_4_3.png" /> CWSS  to N/F -500 mm Primo Gravity main leak rectification  at Kaipamangalam Panchayath<br />\
    <img src="styles/legend/PipeBreakWorkBase_4_4.png" /> CWSS to N/F - Leak rectification work of 400 mm & 500 mm gravity line at Kaipamangalam panchayath<br />\
    <img src="styles/legend/PipeBreakWorkBase_4_5.png" /> CWSS to N/F L eak rectification work of 400mm gravity line at Perinjanam Panchayath<br />\
    <img src="styles/legend/PipeBreakWorkBase_4_6.png" /> CWSS to N/F leak rectification work of 400mm gravity line at Mathilakam panchayath<br />\
    <img src="styles/legend/PipeBreakWorkBase_4_7.png" /> CWSS to N/F Leak rectification work of 500mm and 400mm gravity line Kaipamangalam and Perinjanam Panchayaths<br />\
    <img src="styles/legend/PipeBreakWorkBase_4_8.png" /> CWSS to N/F-Mace.of 400mm premo from Agastheswaram temple to MAthilakam sump<br />\
    <img src="styles/legend/PipeBreakWorkBase_4_9.png" /> CWSS to N/F-Mace.of 500mm premo from CV center to Agastheswaram temple<br />\
    <img src="styles/legend/PipeBreakWorkBase_4_10.png" /> CWSS to Nattika firka:- Mace. of distribution lines at Kaipamangalam panchayath,CWSS to Nattika firka<br />\
    <img src="styles/legend/PipeBreakWorkBase_4_11.png" /> CWSS to Nattika firka:- Mace. of distribution lines at Mathilakam panchayath<br />\
    <img src="styles/legend/PipeBreakWorkBase_4_12.png" /> CWSS to Nattika firka:- Mace. of distribution lines at Perinjanam panchayath<br />\
    <img src="styles/legend/PipeBreakWorkBase_4_13.png" /> CWSS to Nattika Firkka - Mace .of  Distrubution lines at Edathiruthy Panchayath area<br />\
    <img src="styles/legend/PipeBreakWorkBase_4_14.png" /> CWSS to Nattika Firkka - Mace .of 400mm Premo Gravity main From  Sethukulam to Engandiyur.<br />\
    <img src="styles/legend/PipeBreakWorkBase_4_15.png" /> CWSS to Nattika Firkka - Mace .of 500mm & 400mm Premo Gravity main FromCV Centre to Engandiyur.<br />\
    <img src="styles/legend/PipeBreakWorkBase_4_16.png" /> CWSS to Nattika Firkka - Mace .of 500mm Premo Gravity main From CV Centre to Sethukulam (Road Restoration work)<br />' });
var format_PipeBreakDiameterBase_5 = new ol.format.GeoJSON();
var features_PipeBreakDiameterBase_5 = format_PipeBreakDiameterBase_5.readFeatures(json_PipeBreakDiameterBase_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PipeBreakDiameterBase_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PipeBreakDiameterBase_5.addFeatures(features_PipeBreakDiameterBase_5);
var lyr_PipeBreakDiameterBase_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PipeBreakDiameterBase_5, 
                style: style_PipeBreakDiameterBase_5,
                popuplayertitle: 'Pipe Break Diameter Base',
                interactive: true,
    title: 'Pipe Break Diameter Base<br />\
    <img src="styles/legend/PipeBreakDiameterBase_5_0.png" /> 400 mm<br />\
    <img src="styles/legend/PipeBreakDiameterBase_5_1.png" /> 500 mm<br />\
    <img src="styles/legend/PipeBreakDiameterBase_5_2.png" /> 700 mm<br />' });

lyr_GoogleMaps_0.setVisible(true);lyr_GoogleSatelliteHybrid_1.setVisible(true);lyr_SectionBoundary_2.setVisible(true);lyr_PL_premo_outage1_3.setVisible(true);lyr_PipeBreakWorkBase_4.setVisible(true);lyr_PipeBreakDiameterBase_5.setVisible(true);
var layersList = [lyr_GoogleMaps_0,lyr_GoogleSatelliteHybrid_1,lyr_SectionBoundary_2,lyr_PL_premo_outage1_3,lyr_PipeBreakWorkBase_4,lyr_PipeBreakDiameterBase_5];
lyr_SectionBoundary_2.set('fieldAliases', {'begin': 'begin', 'end': 'end', 'visibility': 'visibility', 'Division': 'Division', 'Section': 'Section', });
lyr_PL_premo_outage1_3.set('fieldAliases', {'id': 'id', 'Sub_Divisi': 'Sub_Divisi', 'Division': 'Division', 'Circle': 'Circle', 'length_km': 'length_km', });
lyr_PipeBreakWorkBase_4.set('fieldAliases', {'incident_n': 'incident_n', 'work': 'work', 'datee': 'datee', 'section': 'section', 'sub_divisi': 'sub_divisi', 'division': 'division', 'contractor': 'contractor', 'created_by': 'created_by', 'created_dt': 'created_dt', 'status': 'status', 'leak_statu': 'leak_statu', 'pipe_type': 'pipe_type', 'pipe_size': 'pipe_size', 'closed_dte': 'closed_dte', 'closed_by': 'closed_by', 'closed_img': 'closed_img', 'closed_lat': 'closed_lat', 'closed_lon': 'closed_lon', 'comp_no': 'comp_no', 'comp_dte': 'comp_dte', 'descriptio': 'descriptio', 'landmark': 'landmark', 'id': 'id', 'sl_no': 'sl_no', });
lyr_PipeBreakDiameterBase_5.set('fieldAliases', {'incident_n': 'incident_n', 'work': 'work', 'datee': 'datee', 'section': 'section', 'sub_divisi': 'sub_divisi', 'division': 'division', 'contractor': 'contractor', 'created_by': 'created_by', 'created_dt': 'created_dt', 'status': 'status', 'leak_statu': 'leak_statu', 'pipe_type': 'pipe_type', 'pipe_size': 'pipe_size', 'closed_dte': 'closed_dte', 'closed_by': 'closed_by', 'closed_img': 'closed_img', 'closed_lat': 'closed_lat', 'closed_lon': 'closed_lon', 'comp_no': 'comp_no', 'comp_dte': 'comp_dte', 'descriptio': 'descriptio', 'landmark': 'landmark', 'id': 'id', 'sl_no': 'sl_no', });
lyr_SectionBoundary_2.set('fieldImages', {'begin': 'TextEdit', 'end': 'TextEdit', 'visibility': 'Range', 'Division': 'TextEdit', 'Section': 'TextEdit', });
lyr_PL_premo_outage1_3.set('fieldImages', {'id': 'TextEdit', 'Sub_Divisi': 'TextEdit', 'Division': 'TextEdit', 'Circle': 'TextEdit', 'length_km': 'TextEdit', });
lyr_PipeBreakWorkBase_4.set('fieldImages', {'incident_n': 'TextEdit', 'work': 'TextEdit', 'datee': 'TextEdit', 'section': 'TextEdit', 'sub_divisi': 'TextEdit', 'division': 'TextEdit', 'contractor': 'TextEdit', 'created_by': 'TextEdit', 'created_dt': 'TextEdit', 'status': 'TextEdit', 'leak_statu': 'TextEdit', 'pipe_type': 'TextEdit', 'pipe_size': 'TextEdit', 'closed_dte': 'TextEdit', 'closed_by': 'TextEdit', 'closed_img': 'TextEdit', 'closed_lat': 'TextEdit', 'closed_lon': 'TextEdit', 'comp_no': 'TextEdit', 'comp_dte': 'TextEdit', 'descriptio': 'TextEdit', 'landmark': 'TextEdit', 'id': 'TextEdit', 'sl_no': 'TextEdit', });
lyr_PipeBreakDiameterBase_5.set('fieldImages', {'incident_n': 'TextEdit', 'work': 'TextEdit', 'datee': 'TextEdit', 'section': 'TextEdit', 'sub_divisi': 'TextEdit', 'division': 'TextEdit', 'contractor': 'TextEdit', 'created_by': 'TextEdit', 'created_dt': 'TextEdit', 'status': 'TextEdit', 'leak_statu': 'TextEdit', 'pipe_type': 'TextEdit', 'pipe_size': 'TextEdit', 'closed_dte': 'TextEdit', 'closed_by': 'TextEdit', 'closed_img': 'TextEdit', 'closed_lat': 'TextEdit', 'closed_lon': 'TextEdit', 'comp_no': 'TextEdit', 'comp_dte': 'TextEdit', 'descriptio': 'TextEdit', 'landmark': 'TextEdit', 'id': 'TextEdit', 'sl_no': 'TextEdit', });
lyr_SectionBoundary_2.set('fieldLabels', {'begin': 'hidden field', 'end': 'hidden field', 'visibility': 'hidden field', 'Division': 'hidden field', 'Section': 'header label - always visible', });
lyr_PL_premo_outage1_3.set('fieldLabels', {'id': 'hidden field', 'Sub_Divisi': 'hidden field', 'Division': 'hidden field', 'Circle': 'hidden field', 'length_km': 'hidden field', });
lyr_PipeBreakWorkBase_4.set('fieldLabels', {'incident_n': 'inline label - visible with data', 'work': 'inline label - visible with data', 'datee': 'hidden field', 'section': 'hidden field', 'sub_divisi': 'hidden field', 'division': 'hidden field', 'contractor': 'hidden field', 'created_by': 'hidden field', 'created_dt': 'hidden field', 'status': 'hidden field', 'leak_statu': 'hidden field', 'pipe_type': 'inline label - visible with data', 'pipe_size': 'inline label - visible with data', 'closed_dte': 'inline label - visible with data', 'closed_by': 'inline label - visible with data', 'closed_img': 'hidden field', 'closed_lat': 'hidden field', 'closed_lon': 'hidden field', 'comp_no': 'hidden field', 'comp_dte': 'hidden field', 'descriptio': 'inline label - visible with data', 'landmark': 'inline label - visible with data', 'id': 'hidden field', 'sl_no': 'hidden field', });
lyr_PipeBreakDiameterBase_5.set('fieldLabels', {'incident_n': 'inline label - visible with data', 'work': 'inline label - visible with data', 'datee': 'inline label - visible with data', 'section': 'inline label - visible with data', 'sub_divisi': 'hidden field', 'division': 'hidden field', 'contractor': 'inline label - visible with data', 'created_by': 'inline label - visible with data', 'created_dt': 'inline label - visible with data', 'status': 'no label', 'leak_statu': 'no label', 'pipe_type': 'inline label - visible with data', 'pipe_size': 'inline label - visible with data', 'closed_dte': 'inline label - visible with data', 'closed_by': 'inline label - visible with data', 'closed_img': 'hidden field', 'closed_lat': 'hidden field', 'closed_lon': 'hidden field', 'comp_no': 'hidden field', 'comp_dte': 'hidden field', 'descriptio': 'inline label - visible with data', 'landmark': 'inline label - visible with data', 'id': 'hidden field', 'sl_no': 'hidden field', });
lyr_PipeBreakDiameterBase_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});