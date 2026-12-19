#!/usr/bin/env node
/**
 * The catalog of businesses, apps, screens and components, built from the research in docs/research.
 *
 * - `node bin/catalog.mjs build` reads the sector catalogs (`catalog-sectors-*.md`) and the shared apps
 *   (`catalog-shared-apps.md`), reads the components of every library screen they name from
 *   `statenet/seed/4/component`, and writes `docs/research/catalog.json`: six record maps (industries, verticals, businesses, apps,
 *   screens, components) with the card text, the card's place in its section and the links the hover uses.
 * - `node bin/catalog.mjs load` writes those records into the datasets of the local StateUI server
 *   (`stateui-mcp shared`, loopback port 4205) through its MCP tools.
 */
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const research = join(root, 'docs', 'research');
const library = join(root, 'statenet', 'seed', '4', 'component');
const out = join(research, 'catalog.json');

const SHARED = {
    FIN: 'Finance', INV: 'Inventory', BUY: 'Purchasing', POS: 'Point of sale', SHOP: 'Ecommerce', CRM: 'Customers',
    PEOPLE: 'People and payroll', BOOK: 'Bookings', WORK: 'Jobs and projects', FIELD: 'Field service', DESK: 'Helpdesk',
    DOCS: 'Documents and signatures', SUBS: 'Memberships', MKT: 'Marketing', MAIL: 'Email and messaging',
    ASSET: 'Assets and maintenance', LOG: 'Compliance logs',
};

/** The NAICS sectors' full names, by the short name a card shows */
const SECTOR_NAMES = {
    'Agriculture': 'Agriculture, Forestry, Fishing and Hunting', 'Mining': 'Mining, Quarrying, and Oil and Gas Extraction',
    'Utilities': 'Utilities', 'Construction': 'Construction', 'Manufacturing': 'Manufacturing', 'Wholesale': 'Wholesale Trade',
    'Retail': 'Retail Trade', 'Transport and warehousing': 'Transportation and Warehousing', 'Information': 'Information',
    'Finance': 'Finance and Insurance', 'Real estate': 'Real Estate and Rental and Leasing',
    'Professional': 'Professional, Scientific, and Technical Services', 'Holding': 'Management of Companies and Enterprises',
    'Support services': 'Administrative and Support and Waste Management and Remediation Services',
    'Education': 'Educational Services', 'Health care': 'Health Care and Social Assistance',
    'Recreation': 'Arts, Entertainment, and Recreation', 'Food and lodging': 'Accommodation and Food Services',
    'Other services': 'Other Services (except Public Administration)', 'Public administration': 'Public Administration',
};

const SECTORS = {
    '11': 'Agriculture', '21': 'Mining', '22': 'Utilities', '23': 'Construction', '31': 'Manufacturing',
    '32': 'Manufacturing', '33': 'Manufacturing', '42': 'Wholesale', '44': 'Retail', '45': 'Retail',
    '48': 'Transport and warehousing', '49': 'Transport and warehousing', '51': 'Information', '52': 'Finance', '53': 'Real estate',
    '54': 'Professional', '55': 'Holding', '56': 'Support services', '61': 'Education', '62': 'Health care',
    '71': 'Recreation', '72': 'Food and lodging', '81': 'Other services', '92': 'Public administration',
};

/**
 * The verticals: businesses of one sector that take the same industry apps, by business id. Grouped by hand from the
 * industry apps each business takes; a vertical is the scope a business part is named in
 * (`industry.<vertical>.business.<name>`).
 */
const VERTICALS = {
    'Crop farming': ['produceFarm', 'grainFarm', 'greenhouseNursery', 'customAgServices', 'farmLaborContractor', 'vineyardWinery', 'agritourismFarm', 'mapleHoneyProducer', 'christmasTreeFarm', 'mushroomFarm', 'pollinationService', 'aerialApplicator', 'appleOrchard', 'sodFarm', 'hempFarm', 'pecanOrchard', 'cottonGin', 'mapleSugarhouse', 'flowerFarm', 'cranberryGrower', 'hopFarm', 'hydroponicGrower', 'riceFarm', 'blueberryFarm', 'citrusGrove', 'microgreensGrower', 'vineyardManager', 'hayProducer', 'almondOrchard', 'potatoFarm', 'lavenderFarm', 'peachOrchard', 'sugarbeetGrower', 'oliveGrove', 'seedCleaner', 'garlicFarm', 'strawberryFarm', 'tomatoGreenhouse', 'peanutSheller', 'ginsengGrower', 'tobaccoFarm', 'spawnLab', 'truffleOrchard', 'birchSyrup', 'saffronGrower', 'mossFarm', 'quinoaGrower', 'wasabiGrower', 'pistachioOrchard', 'hazelnutOrchard', 'mintDistillery', 'avocadoGrove', 'cherryOrchard', 'cottonFarm', 'dateGrove', 'aquaponicsFarm', 'walnutHuller', 'bambooGrower', 'gourdFarm', 'sunflowerFarm', 'figOrchard', 'kiwiVineyard', 'pawpawGrower', 'persimmonFarm', 'jojobaFarm', 'guayuleFarm', 'willowGrower', 'pistachioProcessor', 'flaxFarm', 'elderberryFarm', 'aroniaFarm', 'lotusFarm', 'taroFarm', 'vanillaGrower', 'cacaoFarm', 'coffeeFarm', 'teaGarden', 'indigoFarm', 'lingonberryFarm', 'seaBuckthornFarm', 'haskapFarm', 'breadfruitGrove', 'waterChestnutFarm', 'madderGrower', 'teaselGrower', 'loofahFarm', 'pomegranateFarm', 'jujubeFarm', 'gojiFarm', 'currantFarm', 'mulberryFarm', 'horseradishFarm', 'gingerFarm', 'chileFarm', 'sweetPotatoFarm', 'artichokeFarm', 'asparagusFarm', 'watercressFarm', 'sproutGrower', 'edibleFlowerFarm', 'peonyFarm', 'tulipBulbFarm', 'orchidGrower', 'cactusNursery', 'aquaticPlantNursery', 'quinceOrchard', 'macadamiaFarm', 'lycheeFarm', 'dragonFruitFarm', 'passionFruitFarm', 'broomcornFarm', 'starfruitFarm', 'mangoGrove', 'papayaFarm', 'bananaFarm', 'kumquatGrove', 'guavaFarm', 'yuzuGrove', 'sugarcaneFarm', 'lentilFarm', 'steviaFarm', 'manureHauler', 'limeSpreader', 'packingHouse', 'plantBreeder', 'herbFarm', 'seedCertification', 'landLeveling', 'seedPotatoGrower'],
    'Livestock': ['mixedFarm', 'cattleRanch', 'dairyFarm', 'poultryFarm', 'aquacultureFarm', 'equestrianCenter', 'horseBreeder', 'fishHatchery', 'goatDairy', 'feedlot', 'hogFarm', 'apiary', 'fiberFarm', 'farrier', 'sheepRanch', 'bisonRanch', 'wormFarm', 'gameBirdFarm', 'crawfishFarm', 'turkeyFarm', 'alpacaFarm', 'deerFarm', 'rabbitry', 'embryoTransfer', 'quailFarm', 'elkRanch', 'cricketFarm', 'snailFarm', 'duckFarm', 'tilapiaFarm', 'sturgeonCaviar', 'catfishFarm', 'chickHatchery', 'sheepShearer', 'cattleAiTechnician', 'emuFarm', 'troutFarm', 'horseTrainer', 'camelDairy', 'ostrichFarm', 'silkwormFarm', 'angoraRabbitry', 'reindeerFarm', 'pigeonLoft', 'leechFarm', 'blackSoldierFly', 'guineaFowlFarm', 'peafowlBreeder', 'donkeyDairy', 'alligatorFarm', 'squabFarm', 'tropicalFishFarm', 'nightcrawlerPicker', 'waterBuffaloDairy', 'sheepDairy', 'muleBreeder', 'gooseFarm', 'yakRanch', 'turtleFarm', 'queenBreeder', 'bullTestStation', 'rodeoStockContractor', 'targetedGrazing', 'labAnimalBreeder', 'backgrounder', 'woolPool', 'grazingAssociation', 'tropicalFishBreeder', 'reptileBreeder'],
    'Forestry and fishing': ['logging', 'commercialFishing', 'timberlandManager', 'oysterFarm', 'firewoodDealer', 'shrimpFarm', 'wildRiceHarvester', 'seaweedFarm', 'clamFarm', 'wildMushroomForager', 'pearlFarm', 'spongeDiver', 'frogFarm', 'pineResin', 'pineStrawBaler', 'abaloneFarm', 'seaUrchinDiver', 'geoduckDiver', 'burlCutter', 'horseLogging', 'sphagnumHarvester', 'smeltFisher', 'pineNutHarvester', 'scallopDiver', 'prescribedBurn', 'forestryMulching', 'consultingForester', 'logScalingBureau', 'treeSeedNursery', 'timberCruiser'],
    'Home building': ['homeBuilder', 'remodeler', 'landDeveloper', 'logHomeBuilder', 'safeRoom', 'sunroomBuilder', 'retainingWallBuilder', 'modularHomeSetter', 'agingInPlaceRemodeler', 'softStoryRetrofit'],
    'Building trades': ['electrician', 'cablingContractor', 'fireProtection', 'plumbingHvac', 'roofer', 'specialtyTrade', 'solarInstaller', 'restorationContractor', 'poolBuilder', 'wellDriller', 'handymanService', 'millworkShop', 'pavingContractor', 'concreteContractor', 'fenceContractor', 'paintingContractor', 'glassGlazier', 'drywallContractor', 'flooringInstaller', 'insulationContractor', 'masonryContractor', 'steelErector', 'garageDoorCompany', 'deckBuilder', 'blindsInstaller', 'demolitionContractor', 'irrigationContractor', 'elevatorContractor', 'tileInstaller', 'awningMaker', 'waterproofingContractor', 'testAndBalance', 'binErector', 'gutterCleaning', 'satelliteInstaller', 'ductCleaning', 'holidayLighting', 'stairBuilder', 'epoxyFloors', 'playgroundInstaller', 'sprayFoamInsulator', 'sidingContractor', 'terrazzoContractor', 'plasterer', 'pondBuilder', 'lineStriping', 'lightningProtection', 'shotcreteContractor', 'tennisCourtBuilder', 'artificialTurf', 'windowFilm', 'closetInstaller', 'radonMitigation', 'acousticalCeiling', 'firestopContractor', 'bathRefinishing', 'stormShelterInstaller', 'evChargerInstaller', 'generatorInstaller', 'backflowTester', 'gutterInstaller', 'hardscapeContractor', 'stuccoContractor', 'concreteCutting', 'lowVoltageContractor', 'smartHomeInstaller', 'boilerService', 'thatcher', 'dryStoneWaller', 'timberFramer', 'strawBaleBuilder', 'cisternBuilder', 'waterTowerPainter', 'steeplejack', 'rammedEarth', 'concretePolishing', 'boatLiftInstaller', 'hydroseeding', 'flagpoleInstaller', 'terraceBuilder', 'jointSealant', 'dockLeveler', 'overheadCrane', 'greenRoof', 'fireproofing', 'sportFloor', 'avIntegrator', 'palletRacking', 'coolingTower', 'ropeAccess', 'siteFurnishing', 'ballisticGlazing', 'storeFixtures', 'cabinetRefacing', 'concreteLifting', 'crawlSpace', 'commercialRefrigeration', 'ammoniaRefrigeration', 'stoneRestoration', 'indoorAirQuality', 'weatherizationProgram', 'windowRestoration', 'decorativePainter', 'centralVacuum', 'garageFloorCoating', 'atticCleanup', 'finishCarpenter', 'outdoorKitchenBuilder', 'solarOm', 'buildingAutomation', 'babyproofing', 'chillerService', 'steamTrapSurvey', 'wildfireMitigation', 'floodBarrierInstaller', 'fiberSplicing', 'dasInstaller', 'accessControlIntegrator', 'nurseCallInstaller', 'snowmakingContractor'],
    'Commercial and civil': ['commercialBuilder', 'siteContractor', 'dockBuilder', 'poleBarnBuilder', 'directionalBoring', 'towerCrew', 'seawallContractor', 'cleanroomBuilder', 'pileDriver', 'geothermalDriller', 'hydroExcavation', 'foundationRepair', 'dredgingContractor', 'houseLifting', 'houseMover', 'smokestackRepair', 'erosionControl', 'pipeBursting', 'millwright', 'postTensioning', 'parkingRestoration', 'lineClearance', 'guardrailInstaller', 'trafficControl', 'greenhouseBuilder', 'dewatering', 'railroadContractor', 'meterServices', 'poleInspection', 'utilityLocator', 'cathodicProtection', 'leakDetection', 'hydrantService', 'sewerInspection', 'trailBuilder', 'diveContractor', 'golfCourseBuilder', 'ldarContractor', 'substationContractor', 'powerLineContractor', 'stormwaterInspector', 'greenInfrastructure', 'ecologicalRestoration', 'invasiveSpeciesControl', 'debrisMonitoring', 'siloBuilder', 'themedEnvironments', 'groutingContractor', 'caissonDriller', 'iceRoadBuilder'],
    'Food and drink makers': ['brewery', 'craftDistillery', 'foodManufacturer', 'retailBakery', 'smallBatchMaker', 'supplementMaker', 'beverageBottler', 'coffeeRoaster', 'waterIceCompany', 'iceCreamMaker', 'meatProcessor', 'candleSoapMaker', 'kombuchaBrewer', 'cidery', 'chocolateMaker', 'tortilleria', 'feedMill', 'cheeseMaker', 'packagedIceMaker', 'spiceBlender', 'petFoodMaker', 'hotSauceMaker', 'pastaMaker', 'tofuMaker', 'charcuterieMaker', 'pickleMaker', 'saltMaker', 'fishSmokehouse', 'sakeBrewery', 'candyKitchen', 'sorghumMill', 'meadery', 'jamMaker', 'vinegarMaker', 'granolaMaker', 'nutButterMaker', 'dumplingMaker', 'dogTreatBakery', 'pretzelBakery', 'tamaleMaker', 'pierogiMaker', 'salsaMaker', 'babyFoodMaker', 'oliveMill', 'cottonseedOil', 'kimchiMaker', 'misoMaker', 'tempehMaker', 'toffeeMaker', 'baklavaBakery', 'mochiMaker', 'paletaMaker', 'hummusMaker', 'mustardMaker', 'sauerkrautMaker', 'noodleMaker', 'flourMill', 'buckwheatMill', 'maltHouse', 'churroCart', 'gelatinMaker', 'honeyPacker', 'cakeDecorator', 'customCrush', 'birdSeedPacker', 'mobileSlaughter', 'deerProcessor', 'yogurtMaker', 'crackerMaker', 'saladDressingMaker', 'freezeDriedFoods', 'proteinBarMaker', 'cerealMaker', 'nutRoaster', 'riceMill', 'seafoodProcessor', 'handPapermaker'],
    'Job shops': ['machineShop', 'electronicsMaker', 'dentalLab', 'printShop', 'furnitureMaker', 'apparelMaker', 'signMaker', 'guitarMaker', 'potteryStudio', 'jewelryMaker', 'wideFormatPrinter', 'mattressMaker', 'cabinetShop', 'screenPrinter', 'weldingShop', 'surfboardShaper', 'saddlery', 'aerospacePartsMaker', 'knifeMaker', 'stainedGlassStudio', 'bicycleFrameBuilder', 'rugMaker', 'leatherGoodsMaker', 'orthoticsLab', 'bookBindery', 'ornamentalIron', 'cooperage', 'neonShop', 'kayakBuilder', 'sailLoft', 'lureMaker', 'labelConverter', 'gearShop', 'harnessMaker', 'engravingShop', 'violinWorkshop', 'glassblowingStudio', 'tentMaker', 'springMaker', 'crateMaker', 'embroideryShop', 'sheetMetalShop', 'archeryBowMaker', 'pipeOrganBuilder', 'hydraulicHoseShop', 'powderCoater', 'platingShop', 'eyeglassLab', 'woodenToyMaker', 'rodBuilder', 'milliner', 'bootMaker', 'canoeBuilder', 'gunsmith', 'mosaicStudio', 'letterpressPrinter', 'patternShop', 'saunaBuilder', 'tannery', 'bellFoundry', 'broomMaker', 'perfumer', 'ropeMaker', 'drumMaker', 'snowboardMaker', 'cueMaker', 'flagMaker', 'recordPressing', 'longarmQuilter', 'cornholeBoardMaker', 'medalMaker', 'charcoalMaker', 'biocharProducer', 'lapidary', 'globeMaker', 'paperMarbler', 'letterCarver', 'gildedSigns', 'teddyBearMaker', 'puppetMaker', 'maskMaker', 'kiltMaker', 'clogMaker', 'buttonMaker', 'naturalDyer', 'feltMaker', 'basketMaker', 'tipiMaker', 'boatCoverMaker', 'fiberMill', 'cedarShakes', 'wreathMaker', 'chairmaker', 'decoyCarver', 'pelletMill', 'glueMaker', 'featherProcessor', 'fellmonger', 'incenseMaker', 'essentialOilDistiller', 'tinctureMaker', 'dollhouseMaker', 'boneArticulator', 'riggingShop', 'propellerShop', 'corsetMaker', 'hosieryMill', 'badgeMaker', 'stampMaker', 'casketMaker', 'enamelist', 'harpMaker', 'bagpipeMaker', 'fluteMaker', 'loomMaker', 'spurMaker', 'cupolaMaker', 'sundialMaker', 'musicBoxMaker', 'carouselCarver', 'pewterer', 'tinsmith', 'wheelwright', 'coppersmith', 'inkMaker', 'lampworkBeads', 'signPainter', 'jigsawMaker', 'hammockMaker', 'windChimeMaker', 'birdhouseMaker', 'anodizing', 'galvanizing', 'metalStamping', 'waterjet', 'gasketCutter', 'dieShop', 'printing3d', 'sandblasting', 'challengeCoin', 'bookPrinter', 'containerModifier', 'forgeShop', 'dieCaster', 'metalSpinning', 'rollForming', 'tubeBending', 'laserCutter', 'laserEngraver', 'coilWinder', 'rotomolder', 'thermoformer', 'foamFabricator', 'rubberMolder', 'compositeShop', 'scenicShop', 'churchFurniture', 'mascotMaker', 'dyeHouse', 'petAccessoryMaker', 'vestmentMaker', 'marineCanvas', 'draperyWorkroom', 'gameCallMaker', 'gazeboMaker', 'screwMachineShop', 'wireFormer', 'moldMaker', 'urethaneCaster', 'plasticFabricator', 'woodenwareMaker', 'silversmith', 'customShirtmaker', 'bespokeShoemaker', 'heatTreater', 'harpsichordMaker', 'popDisplayMaker'],
    'Materials plants': ['plasticsMolder', 'foundry', 'sawmill', 'countertopFabricator', 'palletMaker', 'readyMixPlant', 'cosmeticsMaker', 'modularHomePlant', 'artFoundry', 'precastPlant', 'renderingPlant', 'trussPlant', 'windowMaker', 'shedBuilder', 'cardboardBoxPlant', 'concreteBlockPlant', 'brickPlant', 'shingleMill', 'burialVault', 'knitMill', 'beddingMaker', 'blowMolder', 'dryIceMaker', 'reclaimedLumber', 'tireRetreader', 'biodieselPlant', 'ethanolPlant', 'kilnDryingService', 'railTiePlant'],
    'Equipment builders': ['machineryBuilder', 'panelBuilder', 'specialtyVehicleBuilder', 'contractAssembler', 'productManufacturer', 'trailerManufacturer', 'medicalDeviceMaker', 'boatBuilder', 'pcbAssembler', 'treestandMaker', 'trailCameraMaker', 'livestockEquipmentMaker', 'kioskMaker', 'shipRepairYard', 'camperVanBuilder', 'electionEquipmentVendor', 'domeKitMaker', 'animatronicsStudio'],
    'Extraction': ['aggregateQuarry', 'oilGasOperator', 'metalMine', 'oilfieldServices', 'peatHarvester', 'gravelPit', 'dimensionStoneQuarry', 'feeDigMine', 'placerMine', 'saltwaterDisposal', 'pumiceQuarry', 'fossilQuarry', 'turquoiseMine', 'garnetMine', 'opalMine', 'lithiumBrine', 'sapphireMine'],
    'Utilities': ['waterUtility', 'electricCoop', 'powerProducer', 'gasUtility', 'pipelineOperator', 'windFarmOperator', 'smallHydro', 'biogasDigester', 'districtHeating', 'solarFarmOperator', 'microgridOperator', 'landfillGas', 'solarRecycler', 'textileRecycler', 'carpetRecycler', 'demandResponse', 'wastewaterOperator', 'batteryStorageDeveloper', 'submetering', 'ditchCompany', 'ruralWaterDistrict', 'lockAndDam'],
    'Online selling': ['onlineStore', 'marketplaceOperator', 'subscriptionBox'],
    'Vending and charging': ['vendingOperator', 'evChargingOperator', 'craneGameRoute', 'hydrogenStation'],
    'Studios and gyms': ['fitnessStudio', 'gym', 'climbingGym', 'shootingRange', 'iceRink', 'sportsComplex', 'golfRange', 'archeryRange', 'battingCages', 'billiardHall', 'ropesCourse', 'miniGolf', 'skatePark', 'rollerRink', 'huntingPreserve', 'gymnasticsAcademy', 'skydivingCenter', 'judoDojo', 'boxingGym', 'ninjaGym', 'makerspace', 'printmakingStudio', 'personalTrainer', 'cheerGym', 'aquaticCenter'],
    'Venues and events': ['familyEntertainmentCenter', 'eventOrganizer', 'musicVenue', 'bowlingCenter', 'casino', 'movieTheater', 'farmersMarketOrganizer', 'weddingVenue', 'motorsportsTrack', 'photoBoothRental', 'escapeRoom', 'trampolinePark', 'paintballPark', 'pumpkinPatch', 'rodeo', 'axeThrowing', 'waterPark', 'goKartTrack', 'arcade', 'banquetHall', 'laserTag', 'hauntedAttraction', 'fairgrounds', 'bingoHall', 'horseRacetrack', 'comedyClub', 'driveIn', 'dinnerTheater', 'planetarium', 'historicHouse', 'triathlonOrganizer', 'fishingTournament', 'rageRoom', 'dogShow', 'pinballArcade', 'dragStrip', 'jazzClub', 'conventionServices', 'speedway', 'motocrossTrack', 'bmxTrack', 'demolitionDerby', 'weddingChapel', 'showCave', 'renaissanceFaire', 'carShowOrganizer', 'balloonDecor', 'raceTiming', 'juniorLivestockSale', 'fanConvention', 'filmFestival', 'trackDayOrganizer', 'writersConference', 'bookFestival', 'eventDecorator', 'murderMysteryDinner', 'magicTheater', 'gunShowPromoter', 'collectiblesShow', 'consumerShowProducer', 'stateFair', 'monsterTruckShow', 'airShow', 'balloonFestival', 'travelingCarnival', 'beautyPageant', 'simRacingCenter', 'fronton', 'sportsbook', 'lanternFestival'],
    'Clubs and leagues': ['sportsClub', 'golfCourse', 'marina', 'minorLeagueTeam', 'esportsTeam', 'privateClub', 'vfwPost', 'dryStackStorage', 'discGolf', 'racquetClub', 'rowingClub', 'curlingClub', 'pickleballClub', 'youthSportsLeague', 'bridgeClub', 'lawnBowlingClub', 'fencingClub', 'poloClub', 'rugbyClub', 'dartsLeague', 'bocceClub', 'croquetClub', 'tractorPull', 'gliderClub', 'dragonBoatClub', 'outriggerClub', 'rocketryClub', 'skiJumpClub', 'velodrome', 'swimTeam', 'yachtClub', 'flyingClub', 'astronomyClub', 'hamRadioClub', 'modelAviation', 'dockDiving', 'agilityClub', 'herdingTrial', 'flyballClub', 'kennelClub', 'retrieverClub', 'poultryFanciers', 'catFanciers', 'barrelRacing', 'mineralClub', 'autocrossClub', 'droneRacingLeague', 'communitySailing', 'skiRacingClub', 'skiPatrol', 'wrestlingClub', 'colorGuard', 'folkDanceSociety', 'bluegrassAssociation', 'cyclingClub', 'runningClub', 'waterPoloClub', 'paddlingClub', 'foxHuntClub', 'spellingBee', 'ultimateClub', 'fantasyLeague', 'regattaCommittee', 'cookOffCircuit'],
    'Parks and resorts': ['amusementPark', 'skiResort', 'outfitter', 'huntingOutfitter', 'rvPark', 'cornMaze', 'zipline', 'snowTubing', 'butterflyHouse', 'payLake', 'pettingFarm', 'riverTubing', 'fishingPier', 'iceFishingRentals', 'surfPark', 'rcTrack', 'llamaTrekking', 'pheasantPreserve', 'snowshoeTours', 'canyoneeringGuide', 'iceClimbingGuide', 'parkourGym', 'footgolfCourse', 'shuffleboardClub', 'mahjongParlor', 'pullTabs', 'raffleOperator', 'offTrackBetting', 'birdingTours', 'stargazingTours', 'foodTours', 'brewTours', 'atvTours', 'jeepTours', 'viaFerrata', 'ponyRides', 'infraredSauna', 'hammam', 'goldPanning', 'sleddingHill', 'slotCarRaceway', 'spearfishing', 'parasailing', 'raftingOutfitter', 'bikePark', 'dinosaurPark', 'mudBogPark', 'arboretum', 'snorkelTour', 'glacierTours', 'snowcatSkiing'],
    'Arts, heritage and talent': ['theaterCompany', 'museum', 'zooAquarium', 'talentAgency', 'workingBand', 'communityTheatre', 'botanicalGarden', 'natureCenter', 'communityOrchestra', 'historicalSociety', 'partyEntertainer', 'publicObservatory', 'weddingDj', 'triviaHost', 'insectarium', 'birdObservatory', 'drumCorps', 'barbershopChorus', 'hennaArtist', 'muralist', 'literaryAgent', 'speakerBureau', 'tourManager', 'silhouetteArtist', 'tintypeStudio', 'theaterRigging', 'laserShow', 'droneShow', 'projectionMapping', 'iceSculptor', 'sandSculptor', 'chainsawCarver', 'bouquetPreservation', 'facePainter', 'santaPerformer', 'caricatureArtist', 'reenactors', 'powwow', 'highlandGames', 'puppetTheater', 'culturalCenter', 'classicalEnsemble', 'musicArranger', 'paperConservator', 'textileConservator', 'artConservator', 'handbellChoir', 'scienceCenter', 'pipeBand', 'modelingAgency', 'intimacyCoordinator', 'extrasCasting', 'costumeDesigner', 'mineTour', 'ghostTownAttraction', 'stageHypnotist', 'fossilPreparator', 'lighthouseSociety', 'waxMuseum', 'herbarium'],
    'Shops': ['clothingBoutique', 'retailShop', 'liquorStore', 'petStore', 'thriftConsignment', 'convenienceStore', 'groceryStore', 'artGallery', 'groceryCoop', 'bookstore', 'hobbyGameStore', 'butcherShop', 'quiltShop', 'mattressStore', 'vapeShop', 'goldBuyer', 'thriftStore', 'consignmentBoutique', 'antiqueMall', 'fabricStore', 'popupRetailer', 'fireworksStand', 'yarnShop', 'comicShop', 'aquariumStore', 'dollarStore', 'tackleShop', 'partySupplyStore', 'shoeStore', 'nutritionStore', 'surplusStore', 'teaShop', 'truckStop', 'cheeseShop', 'wineShop', 'giftShop', 'babyStore', 'beautySupply', 'dancewearShop', 'beadShop', 'rugGallery', 'refillShop', 'coinDealer', 'stampDealer', 'reptileStore', 'fishMarket', 'farmStand', 'trophyShop', 'beekeepingSupply', 'homebrewSupply', 'modelTrainShop', 'recordStore', 'surfShop', 'koiPondStore', 'magicShop', 'oliveOilShop', 'tobacconist', 'hatShop', 'lingerieBoutique', 'christmasStore', 'westernWear', 'craftStore', 'popcornShop', 'rockShop', 'buildingReuseStore', 'geodeShop', 'mulchYard', 'watchDealer', 'sneakerReseller', 'mastectomyBoutique', 'terrariumMaker', 'mapDealer', 'stationeryStore', 'needlepointShop', 'pipeShop', 'petBakery', 'closeoutStore', 'metaphysical', 'workBootTruck', 'wildBirdStore', 'churchSupplyStore', 'halloweenStore', 'generalStore', 'sneakerResale', 'batteryStore', 'religiousBookstore'],
    'Shops with service': ['electronicsStore', 'jewelryStore', 'sportingGoods', 'hardwareStore', 'musicStore', 'bridalShop', 'firearmsDealer', 'bikeShop', 'applianceStore', 'paintStore', 'cannabisDispensary', 'farmSupplyStore', 'opticalShop', 'framingShop', 'uniformStore', 'monumentDealer', 'hairReplacementStudio', 'skiShop', 'mobilityDealer', 'hotTubDealer', 'kitchenBathShowroom', 'cellPhoneStore', 'flooringStore', 'proShop', 'poolSupplyStore', 'fireplaceStore', 'vacuumStore', 'skateShop', 'lightingShowroom', 'runningStore', 'tackShop', 'kitchenStore', 'kiteShop', 'flyShop', 'hearingAidCenter', 'wigShop', 'scrubsShop', 'pianoDealer', 'bonsaiNursery', 'telescopeShop', 'luggageShop', 'hamRadioStore', 'outdoorPowerDealer', 'yachtBroker', 'pyrotechnics', 'backlineRental', 'autoTint', 'personalShopper'],
    'Shops that deliver': ['florist', 'lumberYard', 'furnitureStore', 'gardenCenter', 'fuelDealer', 'propaneDealer', 'mobileFueling', 'heatingOilDealer', 'waterDelivery', 'yachtProvisioning'],
    'Vehicles and parts': ['vehicleDealer', 'autoPartsStore', 'tireShop', 'farmEquipmentDealer', 'rvDealer', 'boatDealer', 'motorcycleDealer', 'salvageYard', 'homeDealer', 'horseTrailerDealer', 'usedTruckDealer', 'truckAccessories', 'offRoadShop', 'wheelchairVanDealer'],
    'Pharmacy': ['pharmacy', 'dmeSupplier', 'outsourcingCompounder', 'nuclearPharmacy', 'ltcPharmacy', 'specialtyPharmacy', 'mailOrderPharmacy', 'compressionFitter', 'medPackPharmacy', 'vetPharmacy'],
    'Freight': ['freightBroker', 'truckingCompany', 'freightForwarder', 'customsBroker', 'carHauler', 'containerDrayage', 'tankTruckCarrier', 'heavyHaul', 'livestockHauler', 'bargeLine', 'shortLineRailroad', 'hotShotCarrier', 'airCargoAgent', 'harborTug', 'intermodalRamp', 'railcarRepair', 'starRoute', 'logHauler', 'pilotCar', 'armoredCarrier', 'reeferCarrier', 'stevedoring', 'dumpTruckHauler', 'horseTransport', 'hazmatCarrier', 'boatTransporter', 'milkHauler', 'grainHauler', 'flatbedCarrier', 'marineTowing', 'transload', 'ftz', 'lineHandlers', 'waterTruck', 'truckDispatcher', 'grainInspection', 'mooringService', 'nvocc', 'groundHandler', 'aircraftDeicing', 'oversizePermits', 'preshipmentInspection', 'autoTransporter'],
    'Passenger transport': ['limoAndCharter', 'ferryOperator', 'nemtProvider', 'aviationServices', 'airCharter', 'schoolBusContractor', 'taxiFleet', 'boatCharter', 'motorcoachCharter', 'helicopterTours', 'micromobilityOperator', 'airportShuttle', 'bareboatCharter', 'taxiCompany', 'aircraftFerry', 'airAmbulance', 'intercityBus', 'paratransit', 'waterTaxi', 'sightseeingTrolley', 'seaplaneOperator', 'balloonRides', 'carriageTours', 'whaleWatch', 'petTransport', 'riverCruise', 'wheelchairVan', 'pedicab', 'airboatTours', 'dogSledTours', 'segwayTours', 'yachtDelivery', 'touristRailroad', 'snowmobileTours', 'jetBoatTours', 'wineTours', 'partyBus', 'duneBuggyTours', 'pedalPub', 'weddingCarHire', 'charterBroker', 'employeeShuttle', 'vanpool', 'designatedDriver', 'aerialTramway'],
    'Moving and towing': ['movingCompany', 'towingCompany', 'pianoMover', 'safeMover', 'officeRelocation'],
    'Delivery and fulfilment': ['courierDelivery', 'warehouse3pl', 'coldStorageWarehouse', 'parcelLocker', 'marineTerminal', 'portableStorage', 'crossDock', 'medicalCourier', 'bondedWarehouse', 'wineStorage', 'bikeCourier', 'furnitureDelivery', 'laundryPickup', 'packAndShip', 'exportCrating', 'mailboxStore', 'droneDelivery', 'luggageStorage', 'fineArtShipper', 'fuelHauler', 'chassisPool', 'containerDepot', 'truckWash', 'reverseLogistics'],
    'Distribution': ['foodDistributor', 'durableGoodsDistributor', 'steelServiceCenter', 'buildingMaterialsDistributor', 'medicalSupplyDistributor', 'itReseller', 'beerWineDistributor', 'chemicalDistributor', 'jansanDistributor', 'seafoodWholesaler', 'flowerWholesaler', 'grainElevator', 'produceWholesaler', 'scrapMetalBuyer', 'textbookDistributor', 'nurseryWholesale', 'fuelJobber', 'packagingDistributor', 'seedCompany', 'beerDistributor', 'electricalSupply', 'candyTobaccoWholesaler', 'restaurantEquipmentDealer', 'hvacDistributor', 'fastenerDistributor', 'bakerySupply', 'plumbingSupply', 'rxLab', 'petSupply', 'lumberWholesaler', 'tileDistributor', 'beautySupplyDistributor', 'tireWholesaler', 'paperDistributor', 'giftWholesaler', 'toyWholesaler', 'industrialSupply', 'computerRefurbisher', 'meatWholesaler', 'dairyDistributor', 'foodImporter', 'eggGrader', 'jewelryWholesaler', 'clothingGrader', 'forkliftDealer', 'roofingDistributor', 'labSupply', 'hayBroker', 'roadSaltDealer', 'firearmsDistributor', 'floralSupplyWholesaler', 'safeDealer', 'artSupplyWholesaler', 'musicalInstrumentWholesaler', 'bicycleDistributor', 'meteoriteDealer', 'bullionDealer', 'tireRecycler', 'lumberBroker', 'fertilizerDealer', 'irrigationDealer', 'cattleBuyer', 'listBroker', 'restaurantSupply', 'weldingSupply', 'signSupply', 'antlerBuyer', 'furBuyer', 'returnPallets', 'bearingDistributor', 'copierDealer', 'twoWayRadio', 'laundryEquipment', 'posDealer', 'aircraftParts', 'safetySupplyDistributor', 'officeFurnitureDealer', 'inventoryLiquidator', 'industrialGasDistributor', 'agRetailer', 'cuttingToolDistributor', 'containerDistributor', 'dentalSupplyDistributor', 'diamondDealer', 'abrasivesDistributor'],
    'Trade and sales agents': ['consumerGoodsWholesaler', 'manufacturersRep', 'importExportTrader', 'wineImporter', 'coffeeImporter', 'shipChandler', 'promoProducts', 'aircraftBroker', 'sourcingAgent', 'produceBroker'],
    'Advice and insurance': ['financialAdviser', 'insuranceAgency', 'insuranceCarrier', 'homeWarrantyCompany', 'independentAdjuster', 'benefitsTpa', 'lossControl', 'suretyAgency', 'cropInsuranceAgency', 'captiveManager', 'publicAdjuster', 'mga', 'compGroup', 'petInsurer', 'reinsuranceBroker', 'actuarialFirm', 'floodZoneDetermination', 'livestockInsurance', 'travelInsurance', 'averageAdjuster', 'premiumAuditor', 'subrogationFirm', 'retirementTpa', 'riskPool', 'debtSettlement', 'pharmacyBenefitManager', 'claimsTpa'],
    'Lending': ['mortgageBroker', 'communityLender', 'pawnShop', 'creditUnion', 'checkCasher', 'premiumFinance', 'bankBranch', 'autoLender', 'reverseMortgage', 'mortgageServicer', 'farmCredit', 'microlender', 'fixFlipLender', 'titleLoan', 'cdfi', 'mcaFunder', 'settlementBuyer', 'paydayLender', 'tradeFinance', 'studentLoanServicer'],
    'Funds and payments': ['fundManager', 'paymentsCompany', 'crowdfundingPortal', 'transferAgent', 'trustCompany', 'merchantIso', 'factoringCompany', 'pensionAdministrator', 'hardMoneyLender', 'taxLienInvestor', 'royaltyFund', 'currencyExchange', 'atmOperator', 'familyOffice', 'investmentClub', 'fundAdministrator', 'chargebackService', 'litigationFunder', 'commodityBroker', 'remittanceAgent', 'fuelCardProvider', 'angelNetwork', 'startupAccelerator', 'royaltyBuyer', 'creditUnionCuso'],
    'Holding': ['holdingCompany'],
    'Media and publishing': ['mediaProducer', 'publisher', 'radioStation', 'recordLabel', 'podcastNetwork', 'creatorBusiness', 'localNewspaper', 'stockPhotoAgency', 'cableTvProducer', 'tvStation', 'localMagazine', 'locationScout', 'postHouse', 'musicPublisher', 'yearbookPublisher', 'audiobookStudio', 'soundDesign', 'cardPublisher', 'bulletinPublisher', 'mapPublisher', 'animationStudio', 'filmDistributor', 'newsletterPublisher', 'captioningService', 'voiceoverStudio', 'fontFoundry', 'boardGamePublisher', 'musicLibrary', 'greetingCardPublisher', 'sheetMusicPublisher', 'foleyStudio', 'castingOffice', 'subtitleStudio', 'dubbingStudio', 'cartographer', 'comicPublisher', 'jingleStudio', 'weddingVideographer', 'crosswordSyndicate', 'radioSyndicator', 'audioTourProducer', 'setBuilder', 'masteringStudio', 'ghostwriter', 'syncLicensing', 'specialEffects', 'mediaTransfer', 'filmLab', 'audioDescription', 'schoolPhotographer', 'sportsPhotographer', 'livestreamService', 'bannerTowing', 'digitalSignage', 'aerialPhotography', 'communityMediaCenter', 'ballotPrinter', 'factChecker', 'vfxStudio', 'motionCapture'],
    'Software and networks': ['softwareCompany', 'internetServiceProvider', 'regionalCarrier', 'dataCenterHost', 'gameStudio', 'domainRegistrar', 'towerCompany', 'dataRecovery', 'webHosting', 'fiberBuilder', 'scanningBureau', 'softwareQA', 'phoneSystem', 'crmConsultancy', 'dataAnalyticsFirm', 'aiConsultancy', 'cloudConsultancy', 'backupProvider', 'telematicsProvider', 'dataBroker', 'dataLabeling', 'contentModeration', 'offshoreDevelopment', 'softwareAssetManagement', 'finopsConsultancy', 'remoteDba', 'erpConsultancy', 'mainframeServices', 'smsGateway'],
    'Libraries': ['publicLibrary', 'toolLibrary', 'bookmobile'],
    'Agencies and consultancies': ['freelanceDesigner', 'managementConsultancy', 'marketingAgency', 'webAgency', 'translationAgency', 'photoStudio', 'itServicesMsp', 'cybersecurityFirm', 'marketResearchFirm', 'billboardCompany', 'courtInterpreters', 'mysteryShopper', 'backgroundScreening', 'genealogist', 'environmentalConsultant', 'medicalBilling', 'processServer', 'grantWriter', 'tradeShowExhibits', 'prFirm', 'foodSafetyConsultant', 'realEstatePhotographer', 'stagingCompany', 'usabilityLab', 'accessibilityConsultant', 'sportsAgent', 'fundraisingConsultant', 'focusGroupFacility', 'pollingFirm', 'fineArtAppraiser', 'documentExaminer', 'weatherForecaster', 'credentialing', 'medicalIllustrator', 'juryConsultant', 'safetyConsultant', 'namingAgency', 'calligrapher', 'mobileBillboard', 'ergonomicsConsultant', 'packagingDesigner', 'sustainabilityConsultant', 'exportCompliance', 'seoAgency', 'influencerAgency', 'petPhotographer', 'hydrologist', 'flyerDistribution', 'legalNurseConsultant', 'bookAppraiser', 'lobbyist', 'signatureGatherer', 'bookIndexer', 'stuntCoordinator', 'animalActors', 'titleSearcher', 'rightOfWayAgent', 'assetSearch', 'litigationSupport', 'trialGraphics', 'immigrationConsultant', 'waterRightsConsultant', 'carbonCredits', 'wetlandBanker', 'ranchBroker', 'patentBroker', 'royaltyAuditor', 'seismicMonitor', 'avalancheForecaster', 'sommelierService', 'yachtManagement', 'proxySolicitor', 'investorRelations', 'bondCounsel', 'municipalAdvisor', 'energyBroker', 'utilityAuditor', 'voterDataFirm', 'redistrictingConsultant', 'prospectResearch', 'plannedGiving', 'freightAuditor', 'precisionAg', 'cropConsultant', 'farmManager', 'farmAppraiser', 'horseAppraiser', 'tileDrainage', 'soc2Auditor', 'privacyConsultant', 'codingAudit', 'archivist', 'merchandiser', 'windowDresser', 'brailleTranscriber', 'autographAuthenticator', 'craneInspector', 'coatingInspection', 'outplacement', 'livestockNutritionist', 'permitExpediter', 'dotCompliance', 'turnaroundFirm', 'estateManagement', 'regulatoryConsultant', 'medicalWriter', 'technicalWriter', 'proposalWriter', 'resumeWriter', 'pciAssessor', 'artInstaller', 'leadGeneration', 'appointmentSetting', 'grantsManagement', 'homeInventory', 'organicCertifier', 'isoRegistrar', 'socialAuditor', 'disasterRecoveryConsultant', 'pharmacovigilance', 'gmpAuditor'],
    'Accounting': ['cpaFirm', 'bookkeepingTaxFirm', 'taxPreparerSeasonal', 'payrollBureau', 'forensicAccountant', 'taxResolution', 'reserveStudy', 'costSegregation', 'valuationFirm', 'enrolledAgent', 'propertyTaxConsultant', 'salesTaxConsultant', 'rdTaxCredit', 'telecomExpense', 'leaseAuditor', 'fractionalCfo'],
    'Design and engineering': ['architectureFirm', 'engineeringFirm', 'chipDesignFirm', 'interiorDesigner', 'homeInspector', 'environmentalConsultancy', 'droneServices', 'landSurveyor', 'patentDraftsman', 'kitchenDesigner', 'acousticsConsultant', 'landscapeArchitect', 'trafficEngineer', 'geotechLab', 'lightingDesigner', 'historicPreservation', 'structuralEngineer', 'hydrographicSurvey', 'energyAuditor', 'radonTester', 'gisConsultant', 'fireProtectionEngineer', 'arboristConsultant', 'modelMaker', 'forensicEngineer', 'wetlandConsultant', 'archaeologyFirm', 'aerialMapping', 'accidentReconstruction', 'fireInvestigator', 'marineSurveyor', 'cargoSurveyor', 'industrialDesigner', 'commissioningAgent', 'scanning3d', 'facadeInspection', 'elevatorInspector', 'buildingEnvelope', 'roofConsultant', 'septicDesigner', 'geophysicalSurvey', 'vibrationMonitoring', 'ambientAirMonitoring', 'thermography', 'bimConsultant', 'scadaIntegrator', 'arcFlashStudy', 'boilerInspector', 'propertyConditionAssessment', 'cloudSeeding', 'consultingMeteorologist'],
    'Legal and title': ['lawFirm', 'titleCompany', 'notarySigningAgency', 'courtReportingFirm', 'immigrationPractice', 'ipLawFirm', 'bailBonds', 'ediscoveryVendor', 'escrowCompany', 'patentSearch', 'expertWitness', 'legalAid', 'mediationPractice', 'estatePlanner', 'bankruptcyFirm', 'familyLawFirm', 'injuryPractice', 'elderLaw', 'apostilleService', 'trademarkFirm', 'probateResearcher', 'heirFinder', 'arbitrator', 'parentingCoordinator', 'evictionService', 'registeredAgent', 'receivership', 'bankruptcyTrustee', 'judgmentRecovery', 'lienService', 'lawyerReferral', 'unclaimedPropertyFinder', 'zoningReportFirm', 'digitalForensics', 'deedOfTrustTrustee'],
    'Labs and veterinary': ['testingLab', 'vetClinic', 'calibrationLab', 'materialsTestingLab', 'clinicalResearchSite', 'equineVet', 'waterLab', 'mobileVet', 'soilLab', 'assayOffice', 'gemLab', 'coinGrader', 'cardGrader', 'emergencyVet', 'clinicalTrialMonitor', 'bullStud', 'equineRehab', 'biorepository', 'ndtInspection', 'cmmInspection', 'stackTesting', 'dhiaLab', 'foodTestingLab', 'cleanroomCertifier', 'biobank', 'oilAnalysisLab', 'vetReferenceLab', 'dairyHerdTesting', 'biosafetyCertifier', 'vivariumOperator', 'dosimetryBadges'],
    'Property': ['landlord', 'propertyManager', 'realEstateBrokerage', 'appraisalFirm', 'realEstateDeveloper', 'manufacturedHomeCommunity', 'studentHousing', 'hoaManager', 'shortTermRentalManager', 'creBroker', 'farmlandManager', 'mineralRights', 'businessBroker', 'aptLocator', 'relocationCompany', 'exchangeAccommodator', 'huntingLeaseBroker', 'towerLeaseAdvisor', 'timeshareResale', 'appraisalManagement', 'propertyPreservation', 'landman', 'siteAcquisition'],
    'Franchising': ['franchisor', 'licensingAgency'],
    'Space rental': ['coworkingSpace', 'selfStorage', 'vacationRentalHost', 'swapMeet', 'rvStorage', 'hangarRental', 'commissaryKitchen', 'photoStudioRental', 'rehearsalSpace', 'privateVault', 'businessIncubator'],
    'Equipment and vehicle rental': ['equipmentRental', 'carRental', 'cameraRentalHouse', 'equipmentLessor', 'craneRental', 'partyRental', 'dumpsterRental', 'avRental', 'costumeRental', 'boatRental', 'trailerRental', 'scaffoldRental', 'tuxedoRental', 'medicalEquipmentRental', 'rentToOwn', 'bounceHouseRental', 'bikeRental', 'pianoRental', 'artLeasing', 'campingGearRental', 'jetSkiRental', 'paddleboardRental', 'bleacherRental', 'fencingRental', 'portableStage', 'propHouse', 'iceMachineLeasing', 'gownRental', 'furnitureRental', 'bandInstrumentRental', 'productionTrailers', 'pictureCars', 'carShare', 'motorcycleRental', 'exoticCarRental', 'canalBoatHire'],
    'Lessons and classes': ['danceStudio', 'sportsInstruction', 'musicLessons', 'tutoringCenter', 'martialArtsSchool', 'drivingSchool', 'coachingPractice', 'languageSchool', 'testPrepCenter', 'swimSchool', 'homeschoolCoop', 'chessClub', 'sailingSchool', 'cookingSchool', 'scubaSchool', 'artSchool', 'firearmsTraining', 'stemCenter', 'actingSchool', 'boatingSafety', 'hunterEducation', 'surfSchool', 'circusSchool', 'sewingSchool', 'blacksmithSchool', 'woodworkingSchool', 'paraglidingSchool', 'freedivingSchool', 'choirSchool', 'mathCircle', 'kiteboardSchool', 'hangGlidingSchool', 'glassFusing', 'paintAndSip', 'weavingStudio', 'etiquetteSchool', 'dyslexiaCenter', 'sleepConsultant', 'childbirthEducator', 'sportsAcademy', 'bikeFitStudio', 'giftedProgram'],
    'Schools and courses': ['onlineCourse', 'vocationalSchool', 'privateSchool', 'privateCollege', 'flightSchool', 'charterSchool', 'codingBootcamp', 'schoolDistrict', 'courtReportingSchool', 'cdlSchool', 'nursingSchool', 'cosmetologySchool', 'afterSchool', 'adultEducation', 'montessoriSchool', 'bartendingSchool', 'amtSchool', 'duiSchool', 'corporateTrainer', 'cprTraining', 'testingCenter', 'weldingSchool', 'realEstateSchool', 'musicConservatory', 'phlebotomySchool', 'motorcycleSchool', 'preschool', 'barberSchool', 'groomingSchool', 'hvacSchool', 'droneSchool', 'linemanSchool', 'culinarySchool', 'englishSchool', 'outdoorSchool', 'massageSchool', 'auctioneerSchool', 'forkliftTraining', 'yogaTeacherTraining', 'guideDogSchool', 'microschool', 'forestSchool', 'outdoorEducation', 'locksmithSchool', 'roboticsLeague', 'debateLeague', 'modelUN', 'mockTrial', 'admissionsConsultant', 'insuranceSchool', 'cnaSchool', 'gunsmithSchool', 'farrierSchool', 'heavyEquipmentSchool', 'commercialDivingSchool', 'religiousSchool', 'salesTraining', 'apprenticeshipProgram', 'onlineProctoring', 'studyAbroadProvider', 'exchangeStudentProgram', 'militaryAcademy', 'seminary'],
    'Clinics': ['chiropractor', 'mentalHealthPractice', 'dentalOffice', 'optometrist', 'orthodontist', 'therapyPractice', 'doctorOffice', 'urgentCare', 'hearingClinic', 'acupunctureClinic', 'birthCenter', 'fertilityClinic', 'physicalTherapy', 'podiatryPractice', 'dermatologyPractice', 'occupationalHealth', 'sleepCenter', 'speechTherapy', 'abaProvider', 'oralSurgery', 'prostheticsClinic', 'refractiveSurgery', 'midwifery', 'allergyClinic', 'woundCareClinic', 'audiologyPractice', 'doulaPractice', 'drugTesting', 'pediatricPractice', 'lactationConsultant', 'occupationalTherapy', 'orthoPractice', 'diabetesEducation', 'weightClinic', 'concussionClinic', 'musicTherapy', 'endodontist', 'visionTherapy', 'veinClinic', 'cardiology', 'painClinic', 'gastroenterology', 'pulmonaryClinic', 'entClinic', 'rheumatology', 'telehealthPractice', 'mobileDentist', 'periodontist', 'urologyPractice', 'neurologyPractice', 'plasticSurgery', 'obgynPractice', 'denturist', 'sportsMedicine', 'travelClinic', 'pediatricDentist', 'naturopath', 'ivHydration', 'hairRestoration', 'prosthetist', 'geneticCounselor', 'lymphedemaClinic', 'handTherapy', 'mohsSurgery', 'laserEyeCenter', 'methadoneClinic', 'sleepDentist', 'scoliosisClinic', 'bariatricClinic', 'ocularist', 'dietitian', 'tmsClinic', 'equineTherapy', 'mobileAnesthesia', 'neuropsychology', 'eatingDisorderClinic', 'neuroRehab', 'stutteringClinic', 'lowVisionClinic', 'tattooRemoval', 'hippotherapy', 'artTherapy', 'dramaTherapy', 'scalpMicro', 'electrolysis', 'anaplastologist', 'dryEyeClinic', 'freeClinic', 'ketamineClinic', 'neurofeedback', 'conciergeMedicine', 'orientationMobility', 'athleticTrainerService', 'mobileClinic', 'earlyIntervention', 'travelVaccineClinic'],
    'Care at home': ['seniorHomeCare', 'homeHealth', 'hospice', 'personalCareAgency', 'respiteCare', 'homeInfusion', 'wildernessTherapy', 'moveManager', 'deathDoula', 'agingLifeCare', 'homeCareRegistry', 'newbornCare', 'homeVisiting', 'palliativeCare', 'medicalAlertMonitoring'],
    'Residential care': ['assistedLiving', 'nursingHome', 'adultDayCare', 'substanceUseTreatment', 'groupHome', 'memoryCare', 'soberLiving', 'reentryHouse', 'familySafetyShelter', 'youthShelter'],
    'Community services': ['childCare', 'socialServices', 'foodBank', 'homelessShelter', 'creditCounseling', 'fosterAgency', 'mealsOnWheels', 'refugeeResettlement', 'communityGarden', 'workforceBoard', 'professionalGuardian', 'supervisedVisitation', 'seniorCenter', 'mentoringProgram', 'diaperBank', 'headStart', 'transitionalHousing', 'representativePayee', 'soupKitchen', 'adoptionAgency', 'habitatAffiliate', 'veteransServices', 'dayHabilitation', 'clothingCloset', 'rentalAssistance', 'jobTraining', 'seniorRides', 'literacyCouncil', 'advocateProgram', 'furnitureBank', 'foodPantry', 'equipmentLoanCloset', 'petFoodPantry', 'warmingCenter', 'communityFridge', 'hospitalityHouse', 'crisisLine', 'seedLibrary', 'toyLibrary', 'therapyDogs', 'chaplaincy', 'searchRescue', 'wildlifeRehab', 'animalSanctuary', 'surrogacyAgency', 'needleExchange', 'battererIntervention', 'communityMediation', 'restorativeJustice', 'victimServices', 'recoveryCenter', 'griefCenter', 'deafServicesCenter', 'homelessDayCenter', 'tinyHomeVillage', 'safeParking', 'streetOutreach', 'mobileShower', 'teenCourt', 'kinshipCare', 'familyPreservation', 'fatherhoodProgram', 'youthCenter', 'supportedEmployment', 'gleaningNetwork', 'timebank'],
    'Medical services': ['ambulance', 'medicalLab', 'ambulatorySurgery', 'imagingCenter', 'dialysisCenter', 'plasmaCenter', 'mobilePhlebotomy', 'cardiacRehab', 'infusionCenter', 'radiationOncology', 'cordBloodBank', 'mobileXray', 'hyperbaricCenter', 'bloodBank', 'eyeBank', 'tissueBank', 'spermBank', 'toxicologyLab', 'pathologyLab', 'organProcurement', 'mobileMammography', 'mobileUltrasound', 'milkBank', 'poisonCenter', 'patientAdvocate', 'dnaTesting', 'utilizationReview', 'willedBody', 'privateAutopsy', 'mobileCrisis', 'aedProgram', 'remotePatientMonitoring', 'medicalInterpreters', 'eggDonorAgency', 'rescueSquad', 'marrowRegistry', 'assistiveTechnology', 'wheelchairSeating', 'perfusionService'],
    'Beauty and wellness': ['medSpa', 'barbershop', 'hairSalon', 'nailSalon', 'daySpa', 'tattooStudio', 'massageStudio', 'tanningSalon', 'lashStudio', 'floatSpa', 'browBar', 'cryotherapy', 'oxygenBar', 'bathhouse', 'matchmaker', 'saltCave', 'ayurveda', 'scarCamouflage', 'psychic', 'imageConsultant', 'sprayTanStudio', 'permanentMakeup', 'hairBraiding', 'energyHealing', 'makeupArtist'],
    'Repair shops': ['autoRepair', 'mobileMechanic', 'autoBody', 'deviceRepair', 'carWash', 'shoeWatchRepair', 'autoGlassShop', 'autoDetailing', 'smallEngineRepair', 'upholsteryShop', 'pianoTechnician', 'tailorAlterations', 'applianceRepair', 'sharpeningShop', 'shoeRepair', 'watchRepair', 'computerRepair', 'taxidermist', 'carAudio', 'instrumentRepair', 'boatyard', 'clockRepair', 'golfCartRepair', 'dollHospital', 'outboardShop', 'sewingMachineRepair', 'phoneRepair', 'jewelryRepair', 'keyCutter', 'shoeShine', 'umbrellaRepair', 'videoTransfer', 'photoRestoration', 'chairCaner', 'knifeSharpening', 'bowRehair', 'typewriterRepair', 'penRepair', 'cylinderTesting', 'windshieldRepair', 'carWrapShop', 'marineInstrumentRepair', 'pinballRepair', 'jukeboxRepair', 'vintageRadioRepair', 'slotMachineRepair', 'cameraRepair', 'mannequinRepair', 'headlightRestoration', 'wetsuitRepair', 'pinstriper', 'alternatorRebuild', 'radiatorShop', 'driveshaftShop', 'transmissionShop', 'injectorShop', 'motorRewind', 'compressorService', 'valveRepair', 'gearboxRepair', 'droneRepair', 'trailerHitch', 'scaleService', 'vintageAudio', 'mobileRvTech', 'torqueBolting', 'kitchenEquipmentRepair', 'marineElectronics', 'boatWinterizing', 'emissionsTesting', 'dieselShop', 'evRepair', 'classicCarRestoration', 'ignitionInterlock', 'furnitureRestorer', 'labEquipmentService', 'windTurbineService', 'turbineBladeRepair', 'loadBankTesting', 'suspensionShop', 'pumpRepair', 'conveyorBeltService', 'lubricationService', 'documentDrying', 'towerClockRestorer'],
    'Pet care': ['dogWalkerPetSitter', 'petGroomingBoarding', 'animalShelter', 'dogTrainer', 'horseBoarding', 'dogDaycare', 'catHotel', 'dogWash', 'dogPark', 'petCemetery', 'dogBreeder', 'canineHydrotherapy', 'houseSitter', 'serviceDogTrainer', 'mobileGrooming', 'canineRehab', 'equineMassage'],
    'Laundry': ['dryCleaner', 'laundromat', 'linenSupply', 'rugCleaning', 'diaperService', 'furStorage', 'cleanroomGarmentLaundry'],
    'Associations and congregations': ['smallCharity', 'regenAgNonprofit', 'religiousCongregation', 'communityAssociation', 'membershipAssociation', 'laborUnion', 'politicalCampaign', 'chamberOfCommerce', 'landTrust', 'repairCafe', 'bikeCoop', 'modelRailroadClub', 'squareDanceClub', 'goClub', 'scrabbleClub', 'fourHClub', 'meditationCenter', 'monastery', 'gardenClub', 'quiltGuild', 'watershedCouncil', 'carillonSociety', 'tenantUnion', 'cohousing', 'boosterClub', 'pto', 'schoolFoundation', 'communityFoundation', 'commodityBoard', 'missionAgency', 'businessImprovementDistrict', 'mainStreetProgram', 'beekeepersAssociation', 'alumniAssociation', 'scoutTroop', 'denominationOffice', 'campusMinistry', 'prisonMinistry', 'kosherCertifier', 'halalCertifier', 'scholarshipFoundation', 'serviceClub'],
    'Funeral and cemetery': ['funeralHome', 'cemetery', 'petCrematory', 'naturalBurial', 'mortuaryTransport', 'burialAtSea', 'cryonicsProvider', 'funeralRemoval', 'ashScattering'],
    'Route services': ['cleaningService', 'junkRemoval', 'landscaping', 'pestControl', 'poolService', 'documentShredding', 'wasteHauler', 'treeService', 'homeOrganizer', 'recordsStorage', 'septicService', 'portableToilets', 'snowRemoval', 'windowCleaning', 'carpetCleaning', 'chimneySweep', 'pressureWashing', 'hoodCleaning', 'fleetWashing', 'medicalWaste', 'moldRemediation', 'asbestosAbatement', 'traumaCleanup', 'graffitiRemoval', 'petWasteRemoval', 'beeRemoval', 'wildlifeRemoval', 'greaseTrapPumping', 'mosquitoService', 'binCleaning', 'aquariumService', 'birdControl', 'lotSweeper', 'dryerVentCleaning', 'solarPanelCleaning', 'goosePatrol', 'bedBugHeat', 'tankCleaning', 'roofSoftWash', 'deckRestoration', 'eventCleanup', 'leadAbatement', 'oilRecycler', 'crimeSceneCleaner', 'falconryAbatement', 'woolClasser', 'horseDentist', 'hoofTrimmer', 'showCattleFitter', 'waterVending', 'chandelierCleaning', 'officeCoffee', 'catchBasinCleaning', 'industrialWaterTreatment', 'roadsideMowing', 'pondManagement', 'interiorPlantscaping', 'beerLineCleaning', 'hullCleaning', 'lawnTreatment', 'boatDetailing', 'wildlifeControl', 'rowSpraying', 'methLabCleanup', 'uvDisinfection'],
    'Staffing and security': ['securityGuard', 'alarmCompany', 'staffingAgency', 'callCenter', 'collectionAgency', 'privateInvestigator', 'locksmith', 'peoProvider', 'executiveSearch', 'eventStaffing', 'mailingHouse', 'medicalTranscription', 'aslInterpreting', 'answeringService', 'parkingEnforcement', 'lifeguardService', 'vehicleRepossession', 'parkingValet', 'k9Detection', 'tenantScreening', 'fingerprinting', 'nannyAgency', 'travelNurseAgency', 'skipTracer', 'polygraphExaminer', 'virtualAssistant', 'conciergeService', 'creditRepair', 'locumTenens', 'auPairAgency', 'brandAmbassador', 'executiveProtection', 'h2aAgent', 'yachtCrew', 'electronicMonitoring', 'confinedSpaceRescue', 'interimExecutive', 'employerOfRecord', 'substituteTeacherAgency', 'householdStaffing', 'itStaffing', 'dentalStaffing'],
    'Contract packing': ['contractPackager', 'contractSterilizer', 'jerkyMaker', 'teaBlender'],
    'Recycling': ['scrapYard', 'mattressRecycler', 'ewasteRecycler', 'sharpsMailback', 'hoardingCleanout', 'drumReconditioner', 'tonerRemanufacturer', 'biosolids', 'transferStation', 'mrf', 'glassRecycler', 'batteryRecycler', 'solventRecycler', 'cookingOilCollector', 'refrigerantReclaimer', 'catalyticRecycler'],
    'Auctions': ['auctionHouse', 'autoAuction', 'livestockAuction', 'estateSaleCompany', 'storageAuctioneer'],
    'Planning and travel': ['eventPlanner', 'travelAgency', 'tourOperator', 'weddingOfficiant', 'exhibitInstaller', 'passportExpediter', 'pilgrimageTours', 'ghostTour', 'medicalTourism', 'corporateTravel', 'stormChaseTours'],
    'Restaurants and bars': ['cafeCoffeeShop', 'quickServiceRestaurant', 'fullServiceRestaurant', 'foodTruck', 'caterer', 'barNightclub', 'ghostKitchen', 'foodHall', 'contractFoodService', 'mobileBar', 'dinerRestaurant', 'pizzaDelivery', 'bakeryCafeWholesale', 'barbecueCaterer', 'cocktailBar', 'cigarLounge', 'brewpub', 'juiceBar', 'iceCreamParlor', 'sushiRestaurant', 'donutShop', 'karaokeBar', 'ramenShop', 'steakhouse', 'beerGarden', 'bubbleTea', 'oysterBar', 'dimSum', 'wineBar', 'taqueria', 'hotDogCart', 'supperClub', 'teaHouse', 'hookahLounge', 'pianoBar', 'boardGameCafe', 'catCafe', 'lobsterPound', 'mealPrep', 'personalChef', 'shavedIce', 'crepeCart', 'cookieShop', 'kavaBar', 'teaRoom', 'cottonCandy', 'coffeeCart', 'pigRoast', 'craftServices'],
    'Lodging': ['bedAndBreakfast', 'hotel', 'resort', 'campgroundRvPark', 'summerCamp', 'vacationClub', 'motelOperator', 'hostel', 'glampingSite', 'dudeRanch', 'fishingLodge', 'extendedStay', 'cottageColony', 'treehouseRentals', 'houseboatRentals', 'yogaRetreat', 'yurtRental', 'hotSpring', 'farmStay', 'tinyHouseVillage', 'boardingHouse', 'workforceCamp', 'fireLookoutRental', 'retreatCenter'],
    'Parking': ['parkingOperator', 'airportParking'],
    'Aircraft maintenance': ['repairStation', 'avionicsShop', 'fboOperator', 'aircraftDetailing', 'aircraftPaint', 'aircraftInterior'],
    'Local government': ['smallMunicipality', 'specialDistrict', 'parksDepartment', 'volunteerFireDepartment', 'transitAgency', 'housingAuthority', 'healthDepartment', 'airportAuthority', 'conservationDistrict', 'animalControl', 'electionsOffice', 'courtClerk', 'roadDepartment', 'cityClerk', 'countyAssessor', 'coroner', 'fireMarshal', 'policeEvidence', 'probationOffice', 'zoningOffice', 'countyRecorder', 'weightsMeasures', 'codeEnforcement', 'emergencyManagement', 'mosquitoControl', 'publicDefender', 'taxCollector', 'buildingInspections', 'irrigationDistrict', 'dmvOffice', 'solidWasteDistrict', 'detentionCenter', 'harborMaster', 'extensionOffice', 'dispatchCenter', 'wildlifeOffice', 'weedDistrict', 'vitalRecords', 'sheriffOffice', 'floodControlDistrict', 'countySurveyor', 'cemeteryDistrict', 'stormwaterUtility', 'lakeManagementDistrict', 'waterMaster', 'hospitalDistrict', 'crossingGuards', 'landBank', 'redevelopmentAgency', 'lawLibrary', 'sbdc', 'buildingDepartment', 'treeBoard', 'historicCommission', 'municipalCourt', 'drugCourt', 'treasurer', 'civilService', 'fleetDepartment', 'childSupport', 'stadiumAuthority', 'tollBridge', 'canalAuthority', 'publicAdministrator', 'prosecutor', 'paroleBoard', 'liquorControl', 'stateLottery', 'racingCommission', 'economicDevelopment', 'visitorsBureau', 'leveeDistrict', 'portDistrict', 'agingAgency', 'ltcOmbudsman', 'brandInspector', 'rentBoard', 'pretrialServices', 'countyAuditor', 'countyJail', 'filmCommission', 'stateWildlifeAgency'],
};

/** Screen types by the words the research uses, to one name each */
const TYPE_ALIASES = {
    'activity view': 'activity', 'map view': 'map', 'hierarchy view': 'hierarchy', 'create and edit form': 'form',
    'import and mapping': 'import', 'point of sale register': 'register', card: 'card list', canvas: 'document view',
    'worklist': 'worklist',
};

/** The components a screen of each type is built from; `*` marks a component that does not exist yet */
const TYPE_COMPONENTS = {
    'list report': ['table', 'universal.composed.filterBar', 'toolbar', 'searchBox', 'pagination'],
    'object page': ['universal.composed.objectHeader', 'tabs', 'descriptionList', 'table', 'universal.composed.activityTimeline'],
    form: ['form', 'textField', 'selectField', 'dateField', 'numberField'],
    'master-detail': ['universal.composed.masterDetail', 'list', 'descriptionList'],
    'transaction entry': ['form', 'universal.composed.lineItemEditor', 'comboboxField', 'dateField', 'stat'],
    wizard: ['universal.composed.wizard', 'steps', 'form'],
    'task list': ['list', 'checkField', 'progress'],
    kanban: ['board', 'card', 'badge'],
    calendar: ['calendar', 'modal', 'form'],
    gantt: ['universal.composed.ganttChart', 'timeline', 'table'],
    map: ['map', 'list', 'card'],
    overview: ['universal.composed.dashboardGrid', 'stat', 'universal.composed.kpiTile', 'chart'],
    'analytical list': ['chart', 'universal.composed.filterBar', 'table', 'stat'],
    report: ['chart', 'table', 'universal.composed.filterBar', 'universal.composed.pivotTable'],
    'card list': ['recordGrid', 'card', 'image'],
    activity: ['universal.composed.activityTimeline', 'composer', 'messageList'],
    'document view': ['document', 'toolbar'],
    register: ['universal.composed.posKeypad', 'table', 'numberField', 'stat'],
    reconciliation: ['universal.composed.reconciliationMatcher', 'table', 'splitPane'],
    booking: ['universal.composed.slotPicker', 'calendar', 'form'],
    checkout: ['form', 'steps', 'descriptionList'],
    hierarchy: ['tree', 'treeDiagram'],
    import: ['fileField', 'universal.composed.importMapper', 'table'],
    settings: ['universal.composed.settingsPanel', 'form', 'switchField'],
    'mobile task': ['universal.composed.barcodeField', 'list', 'numberField'],
    result: ['universal.composed.emptyState', 'alert'],
    worklist: ['table', 'universal.composed.approvalPanel', 'badge'],
};

/** Components so common they would light up every card: left off the cards */
const GENERIC = new Set(['panel', 'text', 'heading', 'divider', 'icon', 'button', 'link', 'markdown', 'image']);

const COLOURS = {
    priority: { 1: '#d9f2ea', 2: '#ece9fb', 3: '#eeeeec' },
    level: { P0: '#1d9e75', P1: '#5b8def', P2: '#ba7517', P3: '#d85a30', P4: '#a32d2d' },
    app: { shared: '#ece9fb', industry: '#f6f5f2' },
    status: { has: '#d9f2ea', pattern: '#ece9fb', missing: '#fbe5dc' },
    tier: { root: '#d9f2ea', composed: '#ece9fb', new: '#fbe5dc' },
};

const short = (text, max) => (text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text);
const camel = (text) => text.toLowerCase().replace(/[^a-z0-9]+(.)/g, (_, c) => c.toUpperCase()).replace(/[^a-zA-Z0-9]/g, '');
const cells = (line) => line.split('|').slice(1, -1).map((cell) => cell.trim());
const plain = (text) => text.replace(/[`*]/g, '').trim();

function readBusinesses(text, file) {
    const lines = text.split('\n');
    const start = lines.findIndex((line) => line.startsWith('| id |'));
    const rows = [];
    for (let i = start + 2; i < lines.length && lines[i].startsWith('|'); i++) {
        const [id, name, naics, forms, apps, subjects, missing, level, establishments, priority] = cells(lines[i]);
        rows.push({ id: plain(id), name: plain(name), naics: plain(naics), forms: plain(forms), apps: apps.split(/\s+/).filter(Boolean),
            subjects: [...subjects.matchAll(/`([A-Za-z][\w.]*)`/g)].map(([, subject]) => subject), missing: plain(missing), level: (level.match(/P[0-4]/) ?? ['P0'])[0], establishments: plain(establishments),
            priority: Number((priority.match(/[123]/) ?? ['3'])[0]), file });
    }
    return rows;
}

function readApps(text) {
    const apps = [];
    let app;
    for (const line of text.split('\n')) {
        const head = line.match(/^### (\+?[A-Za-z]+)\s*$/);
        if (head) {
            app = { code: head[1], summary: '', screens: [], users: '', models: '' };
            apps.push(app);
            continue;
        }
        if (line.startsWith('## ')) app = undefined;
        if (!app) continue;
        if (line.startsWith('Models:')) app.models = ' ';
        if (app.models && !app.models.endsWith('\n')) app.models = line.trim() ? `${app.models} ${line}` : `${app.models}\n`;
        if (!app.summary && line.trim() && !line.startsWith('Users') && !line.startsWith('Screens') && !line.startsWith('Models') && !line.startsWith('- ')) {
            app.summary = plain(line);
        }
        const gate = line.match(/ — for: (not )?([A-Za-z]+)\s*$/);
        const screen = line.replace(/ — for: .*$/, '').match(/^- (.+?) — (.+?) — (.+)$/);
        if (screen) {
            const [, name, type, status] = screen;
            const part = status.match(/has:\s*`?([A-Za-z0-9_.]+)`?/);
            const over = status.match(/\bover\s*`([A-Za-z0-9_.]+)`/);
            app.screens.push({
                name: plain(name), type: TYPE_ALIASES[plain(type).toLowerCase()] ?? plain(type).toLowerCase(),
                status: part ? 'has' : /pattern/.test(status) ? 'pattern' : 'missing', part: part?.[1], model: over?.[1],
                gate: gate ? { trait: gate[2], hide: Boolean(gate[1]) } : undefined,
            });
        }
    }
    return apps;
}

/** The general screen patterns and drawn parts: each is configured by a model or records, so it is keyed with them */
const GENERAL = new Set([
    ...['Table', 'Cards', 'Calendar', 'Board', 'Detail', 'Totals', 'Map', 'Chart', 'Tree'].map((shape) => `universal.screen.record${shape}`),
    ...['slotBoard', 'siteMarks', 'routeLine', 'paperForm', 'nestingSheet', 'fillLevels', 'bodySites', 'depthLog'].map((name) => `universal.composed.${name}`)
]);

/**
 * The models an app's Models line names: the library's in backticks, then after "missing" the new ones in italics or
 * backticks, or as plain words when none is marked. A bare name takes the module of the dotted name before it;
 * parenthesised notes are left out
 */
/**
 * Expands a backticked module with its models in parentheses (`\`industry.healthcare.clinical\` (condition,
 * observation)`) into those models; any other parenthesised note or field list is left out
 */
function expandGroups(text) {
    return text.replace(/(`([A-Za-z][\w.]*)`|\b[a-z][\w]*)?\s*\(([^)]*)\)/g, (all, head, module, list) => {
        const items = list.split(/,|\band\b/).map((item) => item.trim()).filter(Boolean);
        // a field list after a model (`stop (place, window)`) or a note (`(all)`, `(meters)`) is left out; only a
        // module's models expand
        const isModule = module && module.split('.').length === (module.startsWith('industry.') ? 3 : 2);
        if (!isModule || !items.length || !items.every((item) => /^[a-z][A-Za-z0-9]*[^s]$/.test(item) && item !== 'all')) return head ?? '';
        return items.map((item) => `\`${module}.${item}\``).join(', ');
    });
}

/** A new model's name, or the library's model of that name when the library has one in a module the context names */
function libraryOf(name, known, modules) {
    if (name.includes('.')) return { name, library: known.has(name) };
    const gained = [...known].filter((full) => full.endsWith(`.${name}`)
        && [...modules].some((module) => full.startsWith(`${module}.`) || module.startsWith(full.slice(0, full.lastIndexOf('.')))));
    return gained.length === 1 ? { name: gained[0], library: true } : { name, library: false };
}

function readModels(text, known) {
    const clean = expandGroups(text).replace(/^\s*Models:\s*/, '');
    const cut = clean.search(/;?\s*missing\b/);
    const listed = cut < 0 ? clean : clean.slice(0, cut);
    const missing = cut < 0 ? '' : clean.slice(cut);
    const models = [];
    let module = '';
    const resolve = (name) => {
        if (name.includes('.')) {
            // a name the research writes without its scope (`manufacturing.…` for `industry.manufacturing.…`)
            const scoped = known.has(name) ? [name] : [...known].filter((full) => full.endsWith(`.${name}`));
            const full = scoped.length === 1 ? scoped[0] : name;
            module = full.slice(0, full.lastIndexOf('.'));
            return full;
        }
        if (module && known.has(`${module}.${name}`)) return `${module}.${name}`;
        const matches = [...known].filter((full) => full.endsWith(`.${name}`));
        return matches.length === 1 ? matches[0] : module ? `${module}.${name}` : name;
    };
    for (const [, name] of listed.matchAll(/`([A-Za-z][\w.]*)`/g)) {
        // a module named for all its models (`business.invoice`) is no model of its own
        if (!known.has(name) && [...known].some((full) => full.startsWith(`${name}.`) || full.includes(`.${name}.`))) {
            module = [...known].find((full) => full.startsWith(`${name}.`) || full.includes(`.${name}.`)).replace(/\.[^.]+$/, '');
            continue;
        }
        const full = resolve(name);
        models.push({ name: full, library: known.has(full) });
    }
    // the modules the line names, by which a bare new name the library has since gained is known to be the same model
    const modules = new Set(models.map((model) => model.name.slice(0, model.name.lastIndexOf('.'))).filter(Boolean));
    for (const [, module] of clean.matchAll(/`([A-Za-z][\w]*\.[\w.]*)`/g)) modules.add(module);
    const marked = [...missing.matchAll(/\*`?([A-Za-z][\w.]*)`?\*|`([A-Za-z][\w.]*)`/g)].map(([, italic, ticked]) => italic ?? ticked);
    const names = marked.length ? marked : missing.replace(/^;?\s*missing\b/, '').split(/[,;.]\s|[,;]|\band\b/)
        .map((word) => word.trim().replace(/\.$/, '')).filter((word) => /^[a-z][A-Za-z0-9]*$/.test(word));
    for (const name of names) {
        // a module (`business.invoice`, `industry.healthcare.billing`) is no model
        if (name.includes('.') && name.split('.').length < (name.startsWith('industry.') ? 4 : 3)) continue;
        models.push(libraryOf(name, known, modules));
    }
    return models;
}

/** The traits of `## Traits`: each trait's businesses, by trait */
function readTraits(text) {
    const traits = new Map();
    const at = text.indexOf('\n## Traits');
    if (at < 0) return traits;
    for (const [, trait, list] of text.slice(at).matchAll(/^- `([A-Za-z]+)`:[^\n]*?Businesses: ([^\n]+)/gm)) {
        traits.set(trait, new Set([...list.matchAll(/`([A-Za-z]+)`/g)].map((m) => m[1])));
    }
    return traits;
}

/** The library's model names, from the seed's model files */
function libraryModels() {
    const folder = join(root, 'statenet', 'seed', '4', 'model');
    return new Set(readdirSync(folder).filter((file) => file.endsWith('.json')).map((file) => file.replace(/\.json$/, '')));
}

/** The components a library part uses, by walking its tree */
function partComponents(part) {
    const file = join(library, `${part}.json`);
    if (!existsSync(file)) return undefined;
    const found = new Set();
    const walk = (node) => {
        if (Array.isArray(node)) return node.forEach(walk);
        if (node && typeof node === 'object') {
            if (typeof node.component === 'string') found.add(node.component);
            Object.values(node).forEach(walk);
        }
    };
    const json = JSON.parse(readFileSync(file, 'utf8'));
    walk(json.tree ?? json);
    if (json.kind === 'component' || json['@part']?.kind === 'components') found.add(part);
    return [...found];
}

function rootComponents() {
    const map = new Map();
    const base = join(root, 'stateui-components', 'components');
    for (const group of readdirSync(base)) {
        for (const folder of readdirSync(join(base, group))) {
            const file = join(base, group, folder, `${folder}.state.json`);
            if (!existsSync(file)) continue;
            const state = JSON.parse(readFileSync(file, 'utf8'));
            map.set(camel(folder), { category: state.category ?? group, summary: state.summary ?? '' });
        }
    }
    return map;
}

/** Places cards in rows of `columns`, `w` by `h` with `gap`, in the order given */
function place(records, columns, w, h, gap) {
    records.forEach((record, i) => {
        record.x = (i % columns) * (w + gap);
        record.y = Math.floor(i / columns) * (h + gap);
    });
    return Math.ceil(records.length / columns) * (h + gap) - gap;
}

function build() {
    const sectorFiles = readdirSync(research).filter((name) => /^catalog-sectors-.*\.md$/.test(name)).sort();
    const businesses = [];
    const appSources = [];
    for (const file of sectorFiles) {
        const text = readFileSync(join(research, file), 'utf8');
        businesses.push(...readBusinesses(text, file));
        appSources.push(...readApps(text).map((app) => ({ ...app, file })));
    }
    const sharedFile = join(research, 'catalog-shared-apps.md');
    if (existsSync(sharedFile)) appSources.push(...readApps(readFileSync(sharedFile, 'utf8')).map((app) => ({ ...app, file: 'catalog-shared-apps.md' })));
    // one code in two files is one app reused only when they share a screen (by name or library part); otherwise two
    // apps took the same code
    const clashes = [...new Set(appSources.map((a) => a.code))].filter((code) => {
        const sources = appSources.filter((a) => a.code === code);
        return sources.length > 1 && sources.some((a) => a.screens.length) && !sources.slice(1).every((a) =>
            !a.screens.length || a.screens.some((screen) => sources[0].screens.some((other) => other.name === screen.name || (screen.part && other.part === screen.part))) || !sources[0].screens.length);
    });
    if (clashes.length) {
        throw new Error(`app codes defined as different apps in two files: ${clashes.map((code) => `${code} (${appSources.filter((a) => a.code === code).map((a) => a.file).join(', ')})`).join('; ')}`);
    }
    const traits = existsSync(sharedFile) ? readTraits(readFileSync(sharedFile, 'utf8')) : new Map();

    const known = libraryModels();
    // Apps: one per code, screens merged by name
    const apps = new Map();
    const appOf = (code) => {
        if (!apps.has(code)) {
            const shared = !code.startsWith('+');
            apps.set(code, { code, shared, name: shared ? SHARED[code] ?? code : code.slice(1).replace(/([A-Z])/g, ' $1').toLowerCase(),
                summary: '', screens: [], businesses: new Set(), models: [] });
        }
        return apps.get(code);
    };
    for (const source of appSources) {
        const app = appOf(source.code);
        if (!app.summary) app.summary = source.summary;
        if (source.models) for (const model of readModels(source.models, known)) {
            if (!app.models.some((m) => m.name === model.name)) app.models.push(model);
        }
        for (const screen of source.screens) {
            if (!app.screens.some((s) => s.name === screen.name)) app.screens.push(screen);
        }
    }
    const seenBusiness = new Set();
    const uniqueBusinesses = businesses.filter((b) => !seenBusiness.has(b.id) && seenBusiness.add(b.id));
    for (const business of uniqueBusinesses) {
        business.apps = business.apps.filter((code) => /^\+?[A-Za-z]+$/.test(code));
        for (const code of business.apps) appOf(code).businesses.add(business.id);
        // the row's own new models (`stop (place, window), commissaryVisit`) belong to its industry apps, or to all its
        // apps when it has none, unless one of its apps already names them
        const names = expandGroups(business.missing).replace(/`/g, '').split(/[,;]|\band\b|\bplus\b/).map((t) => t.trim())
            .filter((t) => /^[a-z][A-Za-z0-9]*$/.test(t));
        const own = business.apps.filter((code) => code.startsWith('+'));
        // the row's subjects and its industry apps' library modules: a shared app's modules (FIN's accounting) say nothing
        const modules = new Set([...business.subjects, ...own.flatMap((code) => appOf(code).models.filter((m) => m.library)
            .map((m) => m.name.slice(0, m.name.lastIndexOf('.'))))]);
        for (const name of names) {
            const model = libraryOf(name, known, modules);
            if (business.apps.some((code) => appOf(code).models.some((m) => m.name === model.name))) continue;
            for (const code of own.length ? own : business.apps) appOf(code).models.push(model);
        }
    }

    // Short refs keep the hover's patterns short
    const appList = [...apps.values()].sort((a, b) => Number(b.shared) - Number(a.shared) || b.businesses.size - a.businesses.size || a.code.localeCompare(b.code));
    appList.forEach((app, i) => { app.ref = `a${i + 1}`; });

    // Screens: a library screen is one card for every app that uses it; the others belong to their app
    const roots = rootComponents();
    const screens = new Map();
    const components = new Map();
    const componentOf = (name) => {
        const isNew = name.endsWith('*');
        const clean = name.replace(/\*$/, '');
        if (!components.has(clean)) {
            const rootInfo = roots.get(clean);
            const tier = isNew ? 'new' : rootInfo ? 'root' : 'composed';
            components.set(clean, { name: clean, tier, category: rootInfo?.category ?? (isNew ? 'planned' : 'composed'),
                summary: rootInfo?.summary ?? '', screens: new Set(), apps: new Set() });
        }
        return components.get(clean);
    };
    for (const app of appList) {
        for (const screen of app.screens) {
            // a general pattern or drawn part is one screen per model (or per screen name, with no model) it is used over
            const first = screen.status === 'has' && screen.part
                ? (GENERAL.has(screen.part) ? `lib:${screen.part}:${screen.model ?? `${app.code}:${camel(screen.name)}`}` : `lib:${screen.part}`)
                : `${app.code}:${camel(screen.name)}`;
            // the same general pattern over the same model twice in one app (a week and a month calendar) is two screens
            const key = GENERAL.has(screen.part) && screens.get(first)?.uses.has(app.code) ? `${first}:${camel(screen.name)}` : first;
            if (!screens.has(key)) {
                const used = screen.status === 'has' && screen.part ? partComponents(screen.part) : undefined;
                const status = screen.status === 'has' && !used ? 'missing' : screen.status;
                const names = (used ?? TYPE_COMPONENTS[screen.type] ?? ['panel']).filter((name) => !GENERIC.has(name.replace(/\*$/, '')));
                screens.set(key, { key, name: screen.name, type: screen.type, status, part: used ? screen.part : '',
                    apps: new Set(), names: new Set(), uses: new Map(), gate: '', open: new Set(), components: names.map((name) => componentOf(name)) });
            }
            // one app naming one screen twice would lose a name, and a gate would hide the other use
            if (screens.get(key).uses.has(app.code)) {
                throw new Error(`${app.code} names ${key} twice: "${screens.get(key).uses.get(app.code)}" and "${screen.name}"`);
            }
            if (screen.gate) screens.get(key).gate ||= `${screen.gate.hide ? '!' : ''}${screen.gate.trait}`;
            else screens.get(key).open.add(app);
            screens.get(key).apps.add(app);
            screens.get(key).names.add(screen.name);
            screens.get(key).uses.set(app.code, screen.name);
        }
    }
    // a library screen the apps call by different names is named after its part ("settings panel"), not the first app's use
    for (const screen of screens.values()) {
        if (screen.names.size > 1 && screen.part) {
            screen.name = screen.part.split('.').at(-1).replace(/([A-Z])/g, ' $1').toLowerCase();
        }
    }
    const screenList = [...screens.values()];
    screenList.forEach((screen, i) => {
        screen.ref = `s${i + 1}`;
        for (const component of screen.components) {
            component.screens.add(screen.ref);
            for (const app of screen.apps) component.apps.add(app.ref);
        }
    });
    const componentList = [...components.values()].sort((a, b) =>
        ['root', 'composed', 'new'].indexOf(a.tier) - ['root', 'composed', 'new'].indexOf(b.tier) || b.screens.size - a.screens.size);
    componentList.forEach((component, i) => { component.ref = `c${i + 1}`; });

    const appRef = new Map(appList.map((app) => [app.code, app.ref]));
    const strOf = (refs) => `|${refs.join('|')}|`;

    // Industries are the NAICS sectors: a business's sector is the first two digits of its code
    const sectors = [...new Set(Object.values(SECTORS))];
    const indRef = (sector) => `i${sectors.indexOf(sector) + 1}`;
    const sectorOf = new Map(uniqueBusinesses.map((b) => [b.id, SECTORS[b.naics.match(/\d\d/)?.[0] ?? '']]));
    const outside = uniqueBusinesses.filter((b) => !sectorOf.get(b.id));
    if (outside.length) throw new Error(`businesses in no NAICS sector: ${outside.map((b) => b.id).join(', ')}`);
    const businessRecords = uniqueBusinesses
        .map((b) => ({ ...b, sector: sectorOf.get(b.id) }))
        .sort((a, b) => a.file.localeCompare(b.file) || a.sector.localeCompare(b.sector) || a.priority - b.priority || a.name.localeCompare(b.name))
        .map((b) => {
            const refs = b.apps.map((code) => appRef.get(code)).filter(Boolean);
            return {
                key: `b_${b.id}`, ref: `b_${b.id}`, kind: 'business',
                name: b.name.replace(/\s*\(.*?\)\s*/g, ' ').trim(), info: `${b.sector} · NAICS ${b.naics}`,
                title: short(b.name.replace(/\s*\(.*?\)\s*/g, ' ').trim(), 25),
                line1: short(`${b.sector} · NAICS ${b.naics}`, 31),
                line2: short(`${b.apps.length} apps · ${b.level} · priority ${b.priority}`, 31),
                line3: short(/^\d/.test(b.establishments) ? `${b.establishments.split(/[ (;]/)[0]} US sites` : 'US count unverified', 31),
                fill: COLOURS.priority[b.priority], accent: COLOURS.level[b.level],
                apps: refs, comps: [], appStr: strOf(refs), appRe: refs.length ? `\\|(${refs.join('|')})\\|` : '\\|none\\|',
            };
        });
    // Industries: one per sector; apps, screens and components reach an industry through its apps
    const unknown = [...traits.values()].flatMap((ids) => [...ids]).filter((id) => !uniqueBusinesses.some((b) => b.id === id));
    if (unknown.length) throw new Error(`traits name unknown businesses: ${unknown.join(', ')}`);
    for (const record of businessRecords) {
        const own = [...traits].filter(([, ids]) => ids.has(record.ref.slice(2))).map(([trait]) => trait);
        record.traits = own.length ? `|${own.join('|')}|` : '';
        record.inds = [indRef(record.line1.split(' · ')[0])];
        record.kindLabel = 'Business';
    }
    const industryRecords = sectors.map((sector) => {
        const members = businessRecords.filter((b) => b.inds[0] === indRef(sector));
        const refs = [...new Set(members.flatMap((b) => b.apps))];
        const sites = uniqueBusinesses.filter((b) => sectorOf.get(b.id) === sector)
            .reduce((sum, b) => sum + (Number((b.establishments.match(/^[\d,]+/)?.[0] ?? '0').replace(/,/g, '')) || 0), 0);
        const codes = Object.entries(SECTORS).filter(([, name]) => name === sector).map(([code]) => code);
        return {
            key: `i_${camel(sector)}`, ref: indRef(sector), kind: 'industry', kindLabel: 'Industry',
            title: short(sector, 25), name: SECTOR_NAMES[sector], info: codes.length ? `NAICS ${codes.length > 1 ? `${codes[0]}–${codes.at(-1)}` : codes[0]}` : '',
            line1: codes.length ? `NAICS ${codes.length > 1 ? `${codes[0]}–${codes.at(-1)}` : codes[0]}` : 'no NAICS sector',
            line2: `${members.length} ${members.length === 1 ? 'business' : 'businesses'} · ${refs.length} apps`,
            line3: sites ? `${sites.toLocaleString('en-US')} US sites` : 'US count unverified',
            fill: '#f1efe8', accent: '#444441', apps: refs, comps: [], appStr: `|${refs.join('|')}|`, appRe: `\\|(${refs.join('|')})\\|`,
            inds: [indRef(sector)],
        };
    }).filter((record) => record.line2[0] !== '0');
    // Verticals: each business in exactly one; the verticals each app serves through its businesses
    const vertNames = Object.keys(VERTICALS);
    const vertOfBusiness = new Map(Object.entries(VERTICALS).flatMap(([name, ids], i) => ids.map((id) => [id, `v${i + 1}`])));
    const unplaced = uniqueBusinesses.filter((b) => !vertOfBusiness.has(b.id));
    if (unplaced.length) throw new Error(`businesses in no vertical: ${unplaced.map((b) => b.id).join(', ')}`);
    const vertOf = (b) => vertOfBusiness.get(b.id);
    const businessById = new Map(uniqueBusinesses.map((b) => [b.id, b]));
    for (const record of businessRecords) record.vert = [vertOf(businessById.get(record.ref.slice(2)))];
    const appByRef = new Map(appList.map((app) => [app.ref, app]));
    const verticalRecords = vertNames.map((name, i) => {
        const ref = `v${i + 1}`;
        const members = businessRecords.filter((b) => b.vert[0] === ref);
        const refs = [...new Set(members.flatMap((b) => b.apps))];
        const own = refs.map((r) => appByRef.get(r)).filter((app) => !app.shared).map((app) => app.name);
        const sector = members[0].line1.split(' · ')[0];
        return {
            key: `v_${camel(name)}`, ref, kind: 'vertical', kindLabel: 'Vertical',
            title: short(name, 25), name, info: `${sector} · ${own.length ? own.join(', ') : 'shared apps only'}`,
            line1: sector, line2: `${members.length} ${members.length === 1 ? 'business' : 'businesses'} · ${refs.length} apps`,
            line3: short(own.length ? own.join(', ') : 'shared apps only', 31),
            fill: '#f4efe6', accent: '#8a6a3b', apps: refs, comps: [], appStr: strOf(refs), appRe: `\\|(${refs.join('|')})\\|`,
            inds: [members[0].inds[0]], vert: [ref],
        };
    });
    const appRecords = appList.map((app) => {
        const counts = { has: 0, pattern: 0, missing: 0 };
        for (const screen of screenList) if (screen.apps.has(app)) counts[screen.status]++;
        return {
            key: `a_${app.code.replace('+', 'x')}`, ref: app.ref, kind: 'app',
            name: app.shared ? `${app.name} (${app.code})` : app.name,
            title: short(app.shared ? `${app.name} (${app.code})` : app.name, 25),
            line1: app.shared ? 'shared app' : 'industry app',
            line2: `${app.businesses.size} businesses · ${counts.has + counts.pattern + counts.missing} screens`,
            line3: `has ${counts.has} · pattern ${counts.pattern} · new ${counts.missing}`,
            fill: app.shared ? COLOURS.app.shared : COLOURS.app.industry, accent: app.shared ? '#7f77dd' : '#888780',
            apps: [app.ref], comps: [], appStr: strOf([app.ref]), appRe: '',
            kindLabel: app.shared ? 'Shared app' : 'Industry app',
        };
    });
    const screenRecords = screenList
        .sort((a, b) => ['has', 'pattern', 'missing'].indexOf(a.status) - ['has', 'pattern', 'missing'].indexOf(b.status) || a.type.localeCompare(b.type) || a.name.localeCompare(b.name))
        .map((screen) => {
            const refs = [...screen.apps].map((app) => app.ref);
            const appNames = [...screen.apps].map((app) => app.shared ? app.code : app.name);
            return {
                key: screen.ref, ref: screen.ref, kind: 'screen',
                name: screen.name,
                title: short(screen.name, 22),
                line1: short(screen.type, 25),
                line2: short(screen.apps.size > 1 ? `${screen.apps.size} apps` : appNames[0], 25),
                line3: { has: 'in the library', pattern: 'built from a new pattern', missing: 'a new screen' }[screen.status],
                fill: COLOURS.status[screen.status], accent: '',
                apps: refs, comps: screen.components.map((c) => c.ref), appStr: strOf(refs), appRe: '',
                part: screen.part, status: screen.status, kindLabel: 'Screen',
                // what each app calls a library screen the card names after its part; kept in the catalog, not loaded
                ...(screen.names.size > 1 ? { uses: Object.fromEntries(screen.uses) } : {}),
                // a screen only some businesses of its apps use: shown to those with the trait, or hidden from them (hide)
                // the apps that use it ungated (openStr) reach it for every business that takes them
                ...(screen.gate ? { gate: `|${screen.gate.replace('!', '')}|`, ...(screen.gate.startsWith('!') ? { hide: true } : {}),
                    ...(screen.open.size ? { openStr: strOf([...screen.open].map((app) => app.ref)) } : {}) } : {}),
            };
        });
    const componentRecords = componentList.map((component) => {
        const refs = [...component.apps];
        return {
            key: `c_${component.name.replace(/[^A-Za-z0-9]/g, '_')}`, ref: component.ref, kind: 'comp',
            name: component.name.replace(/^universal\.composed\./, ''),
            title: short(component.name.replace(/^universal\.composed\./, ''), 22),
            line1: short(`${component.tier} · ${component.category}`, 25),
            line2: `${component.screens.size} screens · ${refs.length} apps`,
            line3: '\u00a0', fill: COLOURS.tier[component.tier], accent: '',
            apps: refs, comps: [component.ref], appStr: strOf(refs), appRe: '',
            kindLabel: 'Component',
        };
    });

    // Models: one card per model an app names, library models first, then new ones, each by how many apps use it
    const models = new Map();
    for (const app of appList) for (const model of app.models) {
        if (!models.has(model.name)) models.set(model.name, { ...model, apps: [] });
        models.get(model.name).apps.push(app.ref);
    }
    const modelList = [...models.values()].sort((a, b) => Number(b.library) - Number(a.library) || b.apps.length - a.apps.length || a.name.localeCompare(b.name));
    const modelRecords = modelList.map((model, i) => {
        const dot = model.name.lastIndexOf('.');
        const module = dot < 0 ? '' : model.name.slice(0, dot);
        return {
            key: `m${i + 1}`, ref: `m${i + 1}`, kind: 'model',
            title: short(model.name.slice(dot + 1), 22),
            line1: short(model.library ? module : module ? `new · ${module}` : 'new model', 25),
            line2: `${model.apps.length} ${model.apps.length === 1 ? 'app' : 'apps'}`,
            line3: model.library ? 'in the library' : 'a new model',
            fill: model.library ? COLOURS.status.has : COLOURS.status.missing, accent: '',
            apps: model.apps, comps: [], appStr: strOf(model.apps), appRe: `\\|(${model.apps.join('|')})\\|`, status: model.library ? 'has' : 'missing',
        };
    });

    const heights = {
        industries: place(industryRecords, 2, 190, 84, 10),
        verticals: place(verticalRecords, 3, 190, 84, 10),
        businesses: place(businessRecords, 8, 190, 84, 10),
        apps: place(appRecords, 8, 190, 84, 10),
        screens: place(screenRecords, 16, 150, 56, 10),
        components: place(componentRecords, 6, 150, 56, 10),
        models: place(modelRecords, 12, 150, 56, 10),
    };
    const byKey = (records) => Object.fromEntries(records.map((record) => [record.key, record]));
    const catalog = {
        built: new Date().toISOString().slice(0, 10), heights,
        counts: { industries: industryRecords.length, verticals: verticalRecords.length, businesses: businessRecords.length, apps: appRecords.length, screens: screenRecords.length, components: componentRecords.length, models: modelRecords.length },
        industries: byKey(industryRecords), verticals: byKey(verticalRecords), businesses: byKey(businessRecords), apps: byKey(appRecords), screens: byKey(screenRecords), components: byKey(componentRecords), models: byKey(modelRecords),
    };
    writeFileSync(out, `${JSON.stringify(catalog, null, 1)}\n`);
    const status = { has: 0, pattern: 0, missing: 0 };
    for (const s of screenRecords) status[s.status]++;
    const general = new Set(screenRecords.filter((s) => GENERAL.has(s.part)).map((s) => s.part));
    const onGeneral = screenRecords.filter((s) => GENERAL.has(s.part)).length;
    console.log(JSON.stringify({ counts: catalog.counts, heights, screens: { ...status, onGeneral, generalParts: general.size },
        newComponents: componentRecords.filter((c) => c.line1.startsWith('new')).length,
        models: { library: modelList.filter((m) => m.library).length, new: modelList.filter((m) => !m.library).length } }));
}

async function load() {
    const catalog = JSON.parse(readFileSync(out, 'utf8'));
    const { client, call } = await connect();
    for (const section of ['industries', 'verticals', 'businesses', 'apps', 'screens', 'components', 'models']) {
        const records = Object.values(catalog[section]);
        // records the catalog no longer has are removed, so a reload matches the build
        const stored = await call('ui_get', { kind: 'data', name: `catalog-${section}`, path: 'records', depth: 0 }).catch(() => undefined);
        const stale = Object.keys(stored?.value ?? {}).filter((key) => !(key in catalog[section]));
        for (let i = 0; i < stale.length; i += 50) {
            await call('ui_data_write', { dataset: `catalog-${section}`, operations: stale.slice(i, i + 50).map((path) => ({ op: 'remove', path })) });
        }
        if (stale.length) console.log(`${section}: removed ${stale.join(', ')}`);
        for (let i = 0; i < records.length; i += 50) {
            const operations = records.slice(i, i + 50).map(({ key, part, status, ...record }) => ({ op: 'set', path: key,
                value: Object.fromEntries(Object.entries({ name: record.title, info: record.line1, ...record,
                    // what each app calls a screen its card names after its library part
                    ...(record.uses ? { aka: Object.entries(record.uses).map(([code, name]) => `${code}: ${name}`).join(' · ') } : {}),
                }).filter(([field, value]) => value !== ''
                    // no record stores its app list (the app string says the same) or its kind label (the drawer's table derives it)
                    && field !== 'apps' && field !== 'uses' && field !== 'kindLabel' && !(Array.isArray(value) && value.length === 0))) }));
            await call('ui_data_write', { dataset: `catalog-${section}`, model: 'catalog-card', operations });
        }
        console.log(`${section}: ${records.length}`);
    }
    await client.close();
}

/** The sections of the diagram, top down; `on` says when a card relates to the focused card $h */
const SECTIONS = [
    { name: 'inds', dataset: 'industries', kind: 'industry', title: 'Industries', w: 190, h: 84, bar: true, columns: 2,
        legend: 'NAICS sectors the businesses fall in',
        // apps, screens and components carry no industries: they match an industry through its apps, as verticals do
        on: "$h.kind != 'industry' && (($h.kind == 'business' || $h.kind == 'vertical') ? includes($h.inds, $ref) : matches($h.appStr, $appRe))" },
    { name: 'verts', dataset: 'verticals', kind: 'vertical', title: 'Verticals', w: 190, h: 84, bar: true, columns: 3,
        legend: 'businesses of a sector that take the same industry apps',
        on: "($h.kind == 'industry' && includes($inds, $h.ref)) || ($h.kind == 'business' && includes($h.vert, $ref)) || ($h.kind != 'vertical' && $h.kind != 'industry' && $h.kind != 'business' && matches($h.appStr, $appRe))" },
    { name: 'biz', dataset: 'businesses', kind: 'business', title: 'Businesses', w: 190, h: 84, bar: true, columns: 8,
        legend: 'fill: priority 1 green, 2 purple, 3 grey · bar: level P0 green to P4 red',
        on: "($h.kind == 'industry' && includes($inds, $h.ref)) || ($h.kind == 'vertical' && includes($vert, $h.ref)) || ($h.kind != 'business' && $h.kind != 'industry' && $h.kind != 'vertical' && matches($h.appStr, $appRe))" },
    { name: 'apps', dataset: 'apps', kind: 'app', title: 'Apps', w: 190, h: 84, bar: true, columns: 8,
        legend: 'purple: shared apps · grey: industry apps · screens in the library, from a pattern, new',
        on: "$h.kind != 'app' && includes($h.appStr, $appStr)" },
    { name: 'screens', dataset: 'screens', kind: 'screen', title: 'Screens', w: 150, h: 56, bar: false, columns: 16,
        legend: 'green: in the library · purple: from a new pattern · coral: new screen',
        // a business reaches a gated screen only when its traits say it uses it
        on: "($h.kind == 'business' && matches($appStr, $h.appRe) && (!$gate || matches($openStr, $h.appRe) || ($hide ? !includes($h.traits, $gate) : includes($h.traits, $gate)))) || ($h.kind == 'app' && includes($appStr, $h.appStr)) || ($h.kind == 'comp' && includes($comps, $h.ref)) || (($h.kind == 'industry' || $h.kind == 'vertical' || $h.kind == 'model') && matches($appStr, $h.appRe))" },
    { name: 'comps', dataset: 'components', kind: 'comp', title: 'Components', w: 150, h: 56, bar: false, columns: 6,
        legend: 'green: library root · purple: composed · coral: still to build (panels, text, buttons left out)',
        on: "($h.kind == 'business' && matches($appStr, $h.appRe)) || ($h.kind == 'app' && includes($appStr, $h.appStr)) || ($h.kind == 'screen' && includes($h.comps, $ref)) || (($h.kind == 'industry' || $h.kind == 'vertical' || $h.kind == 'model') && matches($appStr, $h.appRe))" },
    { name: 'models', dataset: 'models', kind: 'model', title: 'Models', w: 150, h: 56, bar: false, columns: 12,
        legend: 'green: in the library · coral: a new model, from the apps\' Models lines',
        on: "(($h.kind == 'business' || $h.kind == 'vertical' || $h.kind == 'industry') && matches($appStr, $h.appRe)) || ($h.kind == 'app' && includes($appStr, $h.appStr))" },
];

/** The space above each section's cards and between sections */
const HEADER = 64;
const GAP = 160;
/** The empty selection: the record `$.data.sel.current` holds when no card is selected */
const NONE = { kind: 'none', ref: '', kindLabel: 'none', vert: [], name: '', info: '', title: '', line1: '', line2: '', line3: '', aka: '' };
/** Where the selected card's record lives, the drawer's path, and the commands that select a card and clear it */
const CURRENT = '$.data.sel.current';
/** The drawer's full name and detail line: the record's own, or its card text where it has none */
const VIEW = '$.data.sel.view';
const PANEL = '$.screens.home.children.side.hidden';
const SELECT = [{ command: 'set', target: CURRENT, from: '$row' }, { command: 'set', target: PANEL, value: false }];
const CLEAR = [{ command: 'set', target: CURRENT, value: NONE }];

/** The card drawn once per record of a section: a press selects it */
function cardRow(section) {
    const { w, h } = section;
    const big = h > 60;
    const text = (key, y, size, weight, colour) => ({ component: 'drawText', x: section.bar ? 16 : 10, y, fontSize: size,
        ...(weight ? { weight } : {}), fill: colour, [`<-_text`]: `$row.${key}` });
    return {
        component: 'drawGroup', '<-x': '$row.x', '<-y': '$row.y', '<-opacity': '$row.opacity',
        children: {
            box: { component: 'rect', width: w, height: h, radius: 8, '<-fill': '$row.fill', stroke: '#d3d1c7',
                '<-stroke': '$row.stroke', '<-strokeWidth': '$row.strokeWidth' },
            ...(section.bar ? { bar: { component: 'rect', x: 0, y: 0, width: 6, height: h, radius: 3, '<-fill': '$row.accent' } } : {}),
            title: text('title', big ? 24 : 20, big ? 13 : 12, 600, '#1f1e1c'),
            first: text('line1', big ? 44 : 36, big ? 11 : 10.5, 0, '#5f5e5a'),
            second: text('line2', big ? 60 : 50, big ? 11 : 10.5, 0, '#5f5e5a'),
            ...(big ? { third: text('line3', 76, 11, 0, '#5f5e5a') } : {}),
            hit: { component: 'rect', width: w, height: h, fill: '#ffffff', opacity: 0, interactive: true, '<-_label': '$row.title',
                on: {
                    press: SELECT,
                } },
        },
    };
}

async function connect() {
    const { Client } = await import(`file:///${join(root, 'node_modules/@modelcontextprotocol/sdk/dist/esm/client/index.js').replace(/\\/g, '/')}`);
    const { StreamableHTTPClientTransport } = await import(`file:///${join(root, 'node_modules/@modelcontextprotocol/sdk/dist/esm/client/streamableHttp.js').replace(/\\/g, '/')}`);
    const client = new Client({ name: 'catalog', version: '1.0.0' });
    await client.connect(new StreamableHTTPClientTransport(new URL('http://127.0.0.1:4205/mcp')));
    const call = async (name, args) => {
        const result = await client.callTool({ name, arguments: args });
        const body = result.content?.[0]?.text ?? '';
        if (result.isError) throw new Error(`${name}: ${body}`);
        return JSON.parse(body.startsWith('{') ? body : '{}');
    };
    return { client, call };
}

/** A list of the selected card's related records of one section */
function relatedList(section) {
    return {
        component: 'panel', _title: section.title, collapsible: true, padding: 'none',
        children: {
            items: {
                component: 'list', key: 'ref', '<-items': `$.data.${section.name}`, where: { picked: true }, divided: true,
                rowHeight: 'xl', overflow: 'visible', _empty: `No ${section.title.toLowerCase()}`,
                row: { component: 'panel', padding: 'sm', layout: { type: 'row' }, children: {
                    lines: { component: 'panel', padding: 'none', layout: { type: 'column', gap: 'none' }, placement: { grow: 1, minWidth: '0px' }, children: {
                        name: { component: 'text', textRole: 'label', truncate: 1, '<-_text': '$row.name' },
                        detail: { component: 'text', textRole: 'caption', muted: true, truncate: 1, '<-_text': '$row.info' },
                    } },
                } },
            },
        },
    };
}

async function app() {
    const catalog = JSON.parse(readFileSync(out, 'utf8'));
    const { client, call } = await connect();
    const bands = {};
    let left = 0;
    let height = 0;
    for (const section of SECTIONS) {
        height = Math.max(height, HEADER + catalog.heights[section.dataset]);
        bands[section.name] = {
            component: 'drawGroup', x: left, y: 0,
            children: {
                heading: { component: 'drawText', x: 0, y: 30, fontSize: 30, weight: 700, fill: '#1f1e1c',
                    _text: `${section.title} (${catalog.counts[section.dataset]})` },
                legend: { component: 'drawText', x: 0, y: 52, fontSize: 13, fill: '#5f5e5a', _text: section.legend },
                cards: { component: 'drawGroup', x: 0, y: HEADER, children: {
                    rows: { component: 'drawRepeat', '<-records': `$.data.${section.name}`, row: cardRow(section) },
                } },
            },
        };
        left += section.columns * (section.w + 10) - 10 + GAP;
    }
    const width = left - GAP;
    const pad = 40;
    const box = { x: -pad, y: -pad, width: width + 2 * pad, height: height + 2 * pad };
    const zoomButton = (name, title, icon, commandName) => ({ component: 'button', size: 'sm', variant: 'ghost', _title: title, icon,
        iconPosition: 'only', on: { press: { command: commandName, target: '#canvas' } } });
    const children = {
        main: {
            component: 'panel', layout: { type: 'column', gap: 'none' }, placement: { grow: 1, minWidth: '0px' },
            children: {
                toolbar: {
                    component: 'panel', layout: { type: 'row', gap: 'sm', align: 'center' },
                    children: {
                        title: { component: 'text', _text: 'Business blocks catalog', element: 'h1' },
                        counts: { component: 'text', muted: true, _text: `${catalog.counts.industries} industries · ${catalog.counts.verticals} verticals · ${catalog.counts.businesses} businesses · ${catalog.counts.apps} apps · ${catalog.counts.screens} screens · ${catalog.counts.components} components · ${catalog.counts.models} models` },
                        zoomOut: zoomButton('zoomOut', 'Zoom out', 'minus', 'zoomOut'),
                        zoomIn: zoomButton('zoomIn', 'Zoom in', 'plus', 'zoomIn'),
                        fit: zoomButton('fit', 'Fit everything', 'maximize', 'fit'),
                        details: { component: 'button', size: 'sm', variant: 'ghost', _title: 'Show or hide the details', icon: 'layout-sidebar-right',
                            iconPosition: 'only', on: { press: { command: 'toggle', target: PANEL } } },
                    },
                },
                canvas: {
                    component: 'viewport', '@id': 'canvas', _label: 'The catalog canvas', grid: true, x: 0, y: 0, zoom: 0.5,
                    minZoom: 0.05, maxZoom: 3, hand: false, placement: { height: 'calc(100vh - 76px)' },
                    on: {
                        'key.space': { command: 'set', target: '#canvas.hand', value: true },
                        'keyup.space': { command: 'set', target: '#canvas.hand', value: false },
                        'key.escape': CLEAR,
                    },
                    content: {
                        component: 'drawing', _title: 'Business blocks catalog', viewBox: box,
                        theme: { drawing: { height: `${box.height}px` } },
                        children: { ...bands },
                    },
                },
            },
        },
        side: {
            component: 'panel', hidden: false, elevation: 'raised', corners: 'square', padding: 'lg', overflow: 'scroll',
            layout: { type: 'column', gap: 'lg' }, placement: { basis: '380px', shrink: 0, height: 'calc(100vh - 2px)' },
            children: {
                header: {
                    component: 'panel', padding: 'none', layout: { type: 'row', gap: 'sm', align: 'center' },
                    children: {
                        title: { component: 'text', textRole: 'heading', _text: 'Details', placement: { grow: 1 } },
                        clear: { component: 'button', size: 'sm', variant: 'ghost', _title: 'Clear selection', icon: 'eraser',
                            iconPosition: 'only', on: { press: CLEAR } },
                        close: { component: 'button', size: 'sm', variant: 'ghost', _title: 'Close the details', icon: 'close',
                            iconPosition: 'only', on: { press: { command: 'set', target: PANEL, value: true } } },
                    },
                },
                empty: { component: 'panel', '@id': 'emptyHint', hidden: false, padding: 'lg', layout: { type: 'column', align: 'center', gap: 'md' },
                    children: {
                        icon: { component: 'icon', name: 'pointer', size: 'lg', decorative: true },
                        title: { component: 'text', element: 'p', textRole: 'heading', align: 'center', _text: 'Select a card' },
                        text: { component: 'text', element: 'p', muted: true, align: 'center',
                            _text: 'Click any card to light up everything related to it and see the industries, verticals, businesses, apps and models it involves.' },
                    } },
                selection: {
                    component: 'panel', '@id': 'selection', hidden: true, padding: 'none', layout: { type: 'column', gap: 'lg' },
                    children: {
                        card: {
                            component: 'panel', bordered: true, padding: 'lg', layout: { type: 'column', gap: 'sm' },
                            children: {
                                kind: { component: 'badge', tone: 'accent', size: 'sm', '<-_text': `${VIEW}.kindLabel` },
                                name: { component: 'text', textRole: 'title', '<-_text': `${VIEW}.name` },
                                detail: { component: 'text', '<-_text': `${VIEW}.info` },
                                detail2: { component: 'text', textRole: 'caption', muted: true, '<-_text': `${CURRENT}.line2` },
                                detail3: { component: 'text', textRole: 'caption', muted: true, '<-_text': `${VIEW}.line3` },
                                aka: { component: 'text', textRole: 'caption', muted: true, '<-_text': `${CURRENT}.aka` },
                            },
                        },
                        inds: { ...relatedList(SECTIONS[0]), '@id': 'indsList', hidden: false },
                        verts: { ...relatedList(SECTIONS[1]), '@id': 'vertsList', hidden: false },
                        biz: { ...relatedList(SECTIONS[2]), '@id': 'bizList', hidden: false },
                        apps: { ...relatedList(SECTIONS[3]), '@id': 'appsList', hidden: false },
                        models: { ...relatedList(SECTIONS[6]), '@id': 'modelsList', hidden: false },
                    },
                },
            },
        },
    };
    await call('ui_data_write', { dataset: 'catalog-selection', model: 'catalog-card', operations: [{ op: 'set', path: 'current', value: NONE }, { op: 'set', path: 'view', value: NONE }] });
    const existing = await call('ui_list', { kind: 'apps', query: 'catalog-diagram' });
    const old = existing.items?.find((item) => item.name === 'catalog-diagram');
    if (old) await call('ui_delete', { kind: 'apps', name: 'catalog-diagram', expectedRevision: old.revision });
    const created = await call('ui_app_create', {
        name: 'catalog-diagram', title: 'Business blocks catalog', themes: ['catalog-paper'],
        data: { ...Object.fromEntries(SECTIONS.map((s) => [s.name, { dataset: `catalog-${s.dataset}` }])), sel: { dataset: 'catalog-selection' } },
        home: { component: 'panel', layout: { type: 'row', gap: 'none' }, children },
    });
    const operations = [];
    for (const section of SECTIONS) {
        const at = (field) => `$.data.${section.name}.{id}.${field}`;
        const on = `(${section.on})`;
        const picks = ['inds', 'verts', 'biz', 'apps', 'models'].includes(section.name);
        const picked = `{{ $s.kind != 'none' && ${on.replaceAll('$h', '$s')} }}`;
        operations.push({ op: 'set', unit: `tables.light_${section.name}`, value: {
            runs: 'browser',
            inputs: { h: CURRENT, ...(picks ? { s: CURRENT } : {}),
                ref: at('ref'), inds: at('inds'), vert: at('vert'), comps: at('comps'), gate: at('gate'), hide: at('hide'), openStr: at('openStr'), appStr: at('appStr'), appRe: at('appRe') },
            outputs: { opacity: at('opacity'), stroke: at('stroke'), strokeWidth: at('strokeWidth'), ...(picks ? { picked: at('picked') } : {}) },
            rows: [{
                opacity: `{{ ($h.kind == 'none' || $h.ref == $ref || ${on}) ? 1 : 0.18 }}`,
                stroke: `{{ $h.ref == $ref ? '#1f1e1c' : ($h.kind != 'none' && ${on}) ? '#2f6fde' : '#d3d1c7' }}`,
                strokeWidth: `{{ $h.ref == $ref ? 3 : ($h.kind != 'none' && ${on}) ? 2.5 : 1 }}`,
                ...(picks ? { picked } : {}),
            }],
        } });
    }
    operations.push({ op: 'set', unit: 'tables.drawer', value: {
        runs: 'browser',
        inputs: { s: CURRENT },
        outputs: { name: `${VIEW}.name`, info: `${VIEW}.info`, line3: `${VIEW}.line3`, kindLabel: `${VIEW}.kindLabel`, empty: '#emptyHint.hidden', selection: '#selection.hidden', inds: '#indsList.hidden', verts: '#vertsList.hidden', biz: '#bizList.hidden', apps: '#appsList.hidden', models: '#modelsList.hidden' },
        rows: [{
            name: '{{ $s.name ? $s.name : $s.title }}', info: '{{ $s.info ? $s.info : $s.line1 }}',
            line3: `{{ $s.line3 ? $s.line3 : $s.kind == 'comp' ? '' : $s.fill == '${COLOURS.status.has}' ? 'in the library' : $s.fill == '${COLOURS.status.pattern}' ? 'built from a new pattern' : $s.kind == 'model' ? 'a new model' : 'a new screen' }}`,
            kindLabel: "{{ $s.kind == 'screen' ? 'Screen' : $s.kind == 'comp' ? 'Component' : $s.kind == 'model' ? 'Model' : $s.kind == 'industry' ? 'Industry' : $s.kind == 'vertical' ? 'Vertical' : $s.kind == 'business' ? 'Business' : $s.kind == 'app' ? ($s.line1 == 'shared app' ? 'Shared app' : 'Industry app') : '' }}",
            empty: "{{ $s.kind != 'none' }}", selection: "{{ $s.kind == 'none' }}",
            inds: "{{ $s.kind == 'industry' }}", verts: "{{ $s.kind == 'vertical' }}", biz: "{{ $s.kind == 'business' }}", apps: "{{ $s.kind == 'app' }}", models: "{{ $s.kind == 'model' }}",
        }],
    } });
    const configured = await call('ui_app_configure', { name: 'catalog-diagram', expectedRevision: created.revision,
        ephemeral: [...SECTIONS.flatMap((s) => ['opacity', 'stroke', 'strokeWidth', 'picked'].map((field) => `$.data.${s.name}.*.${field}`)), '$.data.sel.*'] });
    const logic = await call('ui_logic_write', { app: 'catalog-diagram', expectedRevision: configured.revision, operations });
    console.log(JSON.stringify({ app: created.name, revision: logic.revision, warnings: [...(created.warnings ?? []), ...(logic.warnings ?? [])] }));
    await client.close();
}

const command = process.argv[2];
if (command === 'build') build();
else if (command === 'load') await load();
else if (command === 'app') await app();
else console.error('usage: node bin/catalog.mjs build|load|app');
