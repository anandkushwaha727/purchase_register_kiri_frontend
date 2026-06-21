sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"com/matrix/rap/purchaseregister/test/integration/pages/ZPURCHASEList",
	"com/matrix/rap/purchaseregister/test/integration/pages/ZPURCHASEObjectPage"
], function (JourneyRunner, ZPURCHASEList, ZPURCHASEObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('com/matrix/rap/purchaseregister') + '/test/flp.html#app-preview',
        pages: {
			onTheZPURCHASEList: ZPURCHASEList,
			onTheZPURCHASEObjectPage: ZPURCHASEObjectPage
        },
        async: true
    });

    return runner;
});

