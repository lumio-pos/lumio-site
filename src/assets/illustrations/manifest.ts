// Written by scripts/build-illustrations.ts. Do not edit.
// Layers are in paint order. Positions and sizes are percentages of the canvas.
import heroDesktopWall from './hero-desktop/wall.svg?inline'
import heroDesktopBackdrop from './hero-desktop/backdrop.svg?inline'
import heroDesktopLamp1 from './hero-desktop/lamp-1.svg?inline'
import heroDesktopLamp2 from './hero-desktop/lamp-2.svg?inline'
import heroDesktopLamp3 from './hero-desktop/lamp-3.svg?inline'
import heroDesktopShelves from './hero-desktop/shelves.svg?no-inline'
import heroDesktopCashier from './hero-desktop/cashier.svg?no-inline'
import heroDesktopCounter from './hero-desktop/counter.svg?no-inline'
import heroDesktopFloor from './hero-desktop/floor.svg?inline'
import heroDesktopCounterTop from './hero-desktop/counter-top.svg?no-inline'
import heroDesktopTablet from './hero-desktop/tablet.svg?inline'
import heroDesktopTappingArm from './hero-desktop/tapping-arm.svg?no-inline'
import heroDesktopCustomerFrontShadow from './hero-desktop/customer-front-shadow.svg?inline'
import heroDesktopCustomerBackShadow from './hero-desktop/customer-back-shadow.svg?inline'
import heroDesktopCustomerBack from './hero-desktop/customer-back.svg?no-inline'
import heroDesktopCustomerFront from './hero-desktop/customer-front.svg?no-inline'
import heroMobileBackdrop from './hero-mobile/backdrop.svg?inline'
import heroMobileLamp1 from './hero-mobile/lamp-1.svg?inline'
import heroMobileLamp2 from './hero-mobile/lamp-2.svg?inline'
import heroMobileShelves from './hero-mobile/shelves.svg?no-inline'
import heroMobileCashier from './hero-mobile/cashier.svg?no-inline'
import heroMobileCounter from './hero-mobile/counter.svg?no-inline'
import heroMobileTablet from './hero-mobile/tablet.svg?inline'
import heroMobileTappingArm from './hero-mobile/tapping-arm.svg?no-inline'
import problemNightBackdrop from './problem-night/backdrop.svg?inline'
import problemNightWindow from './problem-night/window.svg?no-inline'
import problemNightClock from './problem-night/clock.svg?inline'
import problemNightLight from './problem-night/light.svg?inline'
import problemNightLamp from './problem-night/lamp.svg?inline'
import problemNightOwner from './problem-night/owner.svg?no-inline'
import problemNightDesk from './problem-night/desk.svg?inline'
import problemNightPapers from './problem-night/papers.svg?no-inline'
import problemNightNotebook from './problem-night/notebook.svg?inline'
import problemNightCalculator from './problem-night/calculator.svg?no-inline'
import problemNightCoins from './problem-night/coins.svg?no-inline'
import problemNightArms from './problem-night/arms.svg?no-inline'
import problemNightPaper1 from './problem-night/paper-1.svg?no-inline'
import problemNightPaper2 from './problem-night/paper-2.svg?no-inline'
import problemNightPaper3 from './problem-night/paper-3.svg?no-inline'
import dayMorningSky from './day-morning/sky.svg?inline'
import dayMorningCloud from './day-morning/cloud.svg?inline'
import dayMorningGround from './day-morning/ground.svg?inline'
import dayMorningShop from './day-morning/shop.svg?no-inline'
import dayMorningShutter from './day-morning/shutter.svg?inline'
import dayMorningAwning from './day-morning/awning.svg?no-inline'
import dayMorningStaff from './day-morning/staff.svg?no-inline'
import dayMorningFront from './day-morning/front.svg?no-inline'
import dayNoonSky from './day-noon/sky.svg?inline'
import dayNoonCloud from './day-noon/cloud.svg?inline'
import dayNoonGround from './day-noon/ground.svg?inline'
import dayNoonShop from './day-noon/shop.svg?no-inline'
import dayNoonCashier from './day-noon/cashier.svg?no-inline'
import dayNoonCounter from './day-noon/counter.svg?inline'
import dayNoonCustomers from './day-noon/customers.svg?no-inline'
import dayAfternoonSky from './day-afternoon/sky.svg?inline'
import dayAfternoonCloud from './day-afternoon/cloud.svg?inline'
import dayAfternoonCity from './day-afternoon/city.svg?no-inline'
import dayAfternoonGround from './day-afternoon/ground.svg?inline'
import dayAfternoonScooter from './day-afternoon/scooter.svg?no-inline'
import dayAfternoonOwner from './day-afternoon/owner.svg?no-inline'
import dayNightSky from './day-night/sky.svg?inline'
import dayNightGround from './day-night/ground.svg?inline'
import dayNightShop from './day-night/shop.svg?no-inline'
import dayNightShutter from './day-night/shutter.svg?inline'
import dayNightAwning from './day-night/awning.svg?no-inline'
import dayNightLights from './day-night/lights.svg?inline'
import dayNightStaff from './day-night/staff.svg?no-inline'
import recipeCupBackdrop from './recipe-cup/backdrop.svg?inline'
import recipeCupShadow from './recipe-cup/shadow.svg?inline'
import recipeCupStraw from './recipe-cup/straw.svg?inline'
import recipeCupGlass from './recipe-cup/glass.svg?inline'
import recipeCupLayers from './recipe-cup/layers.svg?inline'
import recipeCupIce1 from './recipe-cup/ice-1.svg?inline'
import recipeCupIce2 from './recipe-cup/ice-2.svg?inline'
import recipeCupIce3 from './recipe-cup/ice-3.svg?inline'
import recipeCupIce4 from './recipe-cup/ice-4.svg?inline'
import recipeCupRim from './recipe-cup/rim.svg?inline'
import proofCheckBackdrop from './proof-check/backdrop.svg?inline'
import proofCheckReceipt from './proof-check/receipt.svg?no-inline'
import proofCheckBox from './proof-check/box.svg?inline'
import proofCheckPerson from './proof-check/person.svg?no-inline'
import proofCheckMagnifierArm from './proof-check/magnifier-arm.svg?no-inline'
import backOfficeLoginBackdrop from './back-office-login/backdrop.svg?inline'
import backOfficeLoginShadow from './back-office-login/shadow.svg?inline'
import backOfficeLoginStorefront from './back-office-login/storefront.svg?no-inline'
import backOfficeLoginAwning from './back-office-login/awning.svg?inline'
import backOfficeLoginChair from './back-office-login/chair.svg?inline'
import backOfficeLoginDesk from './back-office-login/desk.svg?inline'
import backOfficeLoginLaptop from './back-office-login/laptop.svg?no-inline'
import backOfficeLoginOwner from './back-office-login/owner.svg?no-inline'
import backOfficeLoginAccent from './back-office-login/accent.svg?inline'
import somethingWentWrongBackdrop from './something-went-wrong/backdrop.svg?inline'
import somethingWentWrongShadow from './something-went-wrong/shadow.svg?inline'
import somethingWentWrongTablet from './something-went-wrong/tablet.svg?inline'
import somethingWentWrongScreen from './something-went-wrong/screen.svg?inline'
import somethingWentWrongBadge from './something-went-wrong/badge.svg?inline'
import somethingWentWrongAccent from './something-went-wrong/accent.svg?inline'
import noSearchResultsBackdrop from './no-search-results/backdrop.svg?inline'
import noSearchResultsShadow from './no-search-results/shadow.svg?inline'
import noSearchResultsTiles from './no-search-results/tiles.svg?inline'
import noSearchResultsGlass from './no-search-results/glass.svg?inline'
import noSearchResultsAccent from './no-search-results/accent.svg?inline'
import emptyTransactionHistoryBackdrop from './empty-transaction-history/backdrop.svg?inline'
import emptyTransactionHistoryShadow from './empty-transaction-history/shadow.svg?inline'
import emptyTransactionHistoryReceipt from './empty-transaction-history/receipt.svg?inline'
import emptyTransactionHistoryClock from './empty-transaction-history/clock.svg?inline'
import emptyTransactionHistoryAccent from './empty-transaction-history/accent.svg?inline'
import welcomeBackdrop from './welcome/backdrop.svg?inline'
import welcomeShadow from './welcome/shadow.svg?inline'
import welcomeStorefront from './welcome/storefront.svg?no-inline'
import welcomeAwning from './welcome/awning.svg?inline'
import welcomeOwner from './welcome/owner.svg?no-inline'
import welcomeAccent from './welcome/accent.svg?inline'
import deviceTabletFrame from './device-tablet/frame.svg?inline'
import devicePhoneFrame from './device-phone/frame.svg?inline'
import deviceLaptopFrame from './device-laptop/frame.svg?inline'
import productIcedCoffeeArt from './product-iced-coffee/art.svg?no-inline'
import productCroissantArt from './product-croissant/art.svg?no-inline'
import productFriesArt from './product-fries/art.svg?no-inline'

export const illustrations = {
  'hero-desktop': {
    width: 1440,
    height: 940,
    clip: true,
    layers: [
      { id: 'wall', src: heroDesktopWall, x: 0, y: 0, width: 100, height: 100 },
      { id: 'backdrop', src: heroDesktopBackdrop, x: 43.0556, y: 17.8723, width: 76.3889, height: 95.7447 },
      { id: 'lamp-1', src: heroDesktopLamp1, x: 51.9444, y: -0.2128, width: 5.8333, height: 23.5106 },
      { id: 'lamp-2', src: heroDesktopLamp2, x: 73.125, y: -0.2128, width: 5.8333, height: 28.8298 },
      { id: 'lamp-3', src: heroDesktopLamp3, x: 92.9167, y: -0.2128, width: 5.8333, height: 22.234 },
      { id: 'shelves', src: heroDesktopShelves, x: 48.6111, y: 31.4894, width: 52.0833, height: 14.0426 },
      { id: 'cashier', src: heroDesktopCashier, x: 72.6389, y: 45.1064, width: 13.125, height: 29.7872 },
      { id: 'counter', src: heroDesktopCounter, x: 0, y: 73.4043, width: 100, height: 20.6383 },
      { id: 'floor', src: heroDesktopFloor, x: 0, y: 94.0426, width: 100, height: 7.4468 },
      { id: 'counter-top', src: heroDesktopCounterTop, x: 2.4306, y: 65.7447, width: 3.1944, height: 7.6596 },
      { id: 'tablet', src: heroDesktopTablet, x: 45.8333, y: 50.2128, width: 20.8333, height: 23.1915 },
      { id: 'tapping-arm', src: heroDesktopTappingArm, x: 63.8889, y: 60.9574, width: 10.625, height: 8.7234 },
      { id: 'customer-front-shadow', src: heroDesktopCustomerFrontShadow, x: 84.3056, y: 96.5957, width: 14.4444, height: 1.7021 },
      { id: 'customer-back-shadow', src: heroDesktopCustomerBackShadow, x: 94.4444, y: 95.8511, width: 9.7222, height: 1.4894 },
      { id: 'customer-back', src: heroDesktopCustomerBack, x: 93.4722, y: 53.1915, width: 9.5833, height: 43.4043 },
      { id: 'customer-front', src: heroDesktopCustomerFront, x: 83.1944, y: 51.9149, width: 12.4306, height: 45.7447 },
    ],
    slots: [
      { id: 'screen', after: 'tablet', x: 46.4583, y: 51.1702, width: 19.5833, height: 18.75, radius: '3.1915% / 5.1064%' },
    ],
  },
  'hero-mobile': {
    width: 390,
    height: 470,
    clip: true,
    layers: [
      { id: 'backdrop', src: heroMobileBackdrop, x: -15.3846, y: 11.9149, width: 143.5897, height: 110.6383 },
      { id: 'lamp-1', src: heroMobileLamp1, x: 16.1538, y: -0.4255, width: 14.8718, height: 23.617 },
      { id: 'lamp-2', src: heroMobileLamp2, x: 69.4872, y: -0.4255, width: 14.8718, height: 18.9362 },
      { id: 'shelves', src: heroMobileShelves, x: 6.1538, y: 23.4043, width: 34.8718, height: 15.7447 },
      { id: 'cashier', src: heroMobileCashier, x: 63.5897, y: 35.9574, width: 31.0256, height: 38.9362 },
      { id: 'counter', src: heroMobileCounter, x: 0, y: 72.3404, width: 100, height: 27.6596 },
      { id: 'tablet', src: heroMobileTablet, x: 3.0769, y: 42.5532, width: 49.2308, height: 29.7872 },
      { id: 'tapping-arm', src: heroMobileTappingArm, x: 42.8205, y: 56.1702, width: 25.3846, height: 11.2766 },
    ],
    slots: [
      { id: 'screen', after: 'tablet', x: 5.3846, y: 44.4681, width: 44.6154, height: 22.9787, radius: '5.1724% / 8.3333%' },
    ],
  },
  'problem-night': {
    width: 680,
    height: 520,
    clip: true,
    layers: [
      { id: 'backdrop', src: problemNightBackdrop, x: 2.9412, y: 11.5385, width: 94.1176, height: 76.9231 },
      { id: 'window', src: problemNightWindow, x: 11.4706, y: 25.3846, width: 18.8235, height: 24.4231 },
      { id: 'clock', src: problemNightClock, x: 75.8824, y: 26.1538, width: 12.9412, height: 16.9231 },
      { id: 'light', src: problemNightLight, x: 28.5294, y: 22.6923, width: 42.9412, height: 51.9231 },
      { id: 'lamp', src: problemNightLamp, x: 42.0588, y: -0.3846, width: 15.8824, height: 23.6538 },
      { id: 'owner', src: problemNightOwner, x: 37.0588, y: 36.5385, width: 21.3235, height: 41.1538 },
      { id: 'desk', src: problemNightDesk, x: 8.8235, y: 74.6154, width: 82.3529, height: 23.2692 },
      { id: 'papers', src: problemNightPapers, x: 17.7941, y: 49.6154, width: 58.3824, height: 45.5769 },
      { id: 'notebook', src: problemNightNotebook, x: 40, y: 70.3846, width: 20.5882, height: 4.2308 },
      { id: 'calculator', src: problemNightCalculator, x: 75.7353, y: 63.0769, width: 7.6471, height: 11.9231 },
      { id: 'coins', src: problemNightCoins, x: 63.6765, y: 70.5769, width: 8.2353, height: 4.0385 },
      { id: 'arms', src: problemNightArms, x: 37.0588, y: 49.8077, width: 25.8824, height: 26.1538 },
      { id: 'paper-1', src: problemNightPaper1, x: 33.8235, y: 36.7308, width: 8.0882, height: 12.3077 },
      { id: 'paper-2', src: problemNightPaper2, x: 63.0882, y: 43.8462, width: 7.3529, height: 11.3462 },
      { id: 'paper-3', src: problemNightPaper3, x: 87.9412, y: 55.1923, width: 6.3235, height: 10.1923 },
    ],
    slots: [],
  },
  'day-morning': {
    width: 360,
    height: 320,
    clip: false,
    layers: [
      { id: 'sky', src: dayMorningSky, x: 63.8889, y: 41.875, width: 34.4444, height: 38.75 },
      { id: 'cloud', src: dayMorningCloud, x: 6.6667, y: 14.375, width: 16.1111, height: 8.125 },
      { id: 'ground', src: dayMorningGround, x: 0, y: 91.25, width: 100, height: 8.75 },
      { id: 'shop', src: dayMorningShop, x: 23.8889, y: 22.5, width: 75, height: 68.75 },
      { id: 'shutter', src: dayMorningShutter, x: 28.8889, y: 54.375, width: 50.5556, height: 17.1875 },
      { id: 'awning', src: dayMorningAwning, x: 22.2222, y: 44.375, width: 63.8889, height: 14.375 },
      { id: 'staff', src: dayMorningStaff, x: 4.4444, y: 38.125, width: 30, height: 57.8125 },
      { id: 'front', src: dayMorningFront, x: 86.1111, y: 74.6875, width: 11.1111, height: 19.0625 },
    ],
    slots: [],
  },
  'day-noon': {
    width: 360,
    height: 320,
    clip: false,
    layers: [
      { id: 'sky', src: dayNoonSky, x: 76.1111, y: 10.625, width: 14.4444, height: 16.25 },
      { id: 'cloud', src: dayNoonCloud, x: 41.6667, y: 22.5, width: 17.7778, height: 8.125 },
      { id: 'ground', src: dayNoonGround, x: 0, y: 91.25, width: 100, height: 8.75 },
      { id: 'shop', src: dayNoonShop, x: 1.6667, y: 22.5, width: 53.8889, height: 68.75 },
      { id: 'cashier', src: dayNoonCashier, x: 20.8333, y: 57.8125, width: 15.2778, height: 25 },
      { id: 'counter', src: dayNoonCounter, x: 7.2222, y: 75.625, width: 42.7778, height: 15.625 },
      { id: 'customers', src: dayNoonCustomers, x: 43.3333, y: 38.4375, width: 55.5556, height: 58.4375 },
    ],
    slots: [],
  },
  'day-afternoon': {
    width: 360,
    height: 320,
    clip: false,
    layers: [
      { id: 'sky', src: dayAfternoonSky, x: 6.1111, y: 45, width: 38.8889, height: 43.75 },
      { id: 'cloud', src: dayAfternoonCloud, x: 59.4444, y: 14.375, width: 19.4444, height: 8.125 },
      { id: 'city', src: dayAfternoonCity, x: 51.6667, y: 50, width: 43.3333, height: 41.25 },
      { id: 'ground', src: dayAfternoonGround, x: 0, y: 91.25, width: 100, height: 8.75 },
      { id: 'scooter', src: dayAfternoonScooter, x: 41.6667, y: 50.3125, width: 48.8889, height: 45.3125 },
      { id: 'owner', src: dayAfternoonOwner, x: 15, y: 36.875, width: 26.9444, height: 59.6875 },
    ],
    slots: [],
  },
  'day-night': {
    width: 360,
    height: 320,
    clip: false,
    layers: [
      { id: 'sky', src: dayNightSky, x: 4.4444, y: 8.75, width: 87.7778, height: 60.625 },
      { id: 'ground', src: dayNightGround, x: 0, y: 91.25, width: 100, height: 8.75 },
      { id: 'shop', src: dayNightShop, x: 36.1111, y: 22.5, width: 60.5556, height: 68.75 },
      { id: 'shutter', src: dayNightShutter, x: 41.1111, y: 54.375, width: 50.5556, height: 35.9375 },
      { id: 'awning', src: dayNightAwning, x: 34.4444, y: 44.375, width: 63.8889, height: 14.375 },
      { id: 'lights', src: dayNightLights, x: 35.8333, y: 39.0625, width: 61.1111, height: 7.8125 },
      { id: 'staff', src: dayNightStaff, x: 7.2222, y: 32.1875, width: 28.0556, height: 64.375 },
    ],
    slots: [],
  },
  'recipe-cup': {
    width: 260,
    height: 340,
    clip: false,
    layers: [
      { id: 'backdrop', src: recipeCupBackdrop, x: 3.0769, y: 20, width: 93.8462, height: 71.7647 },
      { id: 'shadow', src: recipeCupShadow, x: 17.6923, y: 92.3529, width: 64.6154, height: 4.7059 },
      { id: 'straw', src: recipeCupStraw, x: 55.7692, y: 0.8824, width: 21.5385, height: 21.1765 },
      { id: 'glass', src: recipeCupGlass, x: 22.3077, y: 17.6471, width: 55.3846, height: 76.4706 },
      { id: 'layers', src: recipeCupLayers, x: 26.5385, y: 28.2353, width: 46.9231, height: 63.5294 },
      { id: 'ice-1', src: recipeCupIce1, x: 34.6154, y: 30, width: 12.3077, height: 9.4118 },
      { id: 'ice-2', src: recipeCupIce2, x: 49.2308, y: 27.6471, width: 12.3077, height: 9.4118 },
      { id: 'ice-3', src: recipeCupIce3, x: 59.6154, y: 35.5882, width: 11.5385, height: 8.8235 },
      { id: 'ice-4', src: recipeCupIce4, x: 39.2308, y: 41.1765, width: 12.3077, height: 9.4118 },
      { id: 'rim', src: recipeCupRim, x: 20, y: 15.8824, width: 60, height: 52.6471 },
    ],
    slots: [],
  },
  'proof-check': {
    width: 520,
    height: 320,
    clip: false,
    layers: [
      { id: 'backdrop', src: proofCheckBackdrop, x: 5.7692, y: 6.25, width: 88.4615, height: 93.75 },
      { id: 'receipt', src: proofCheckReceipt, x: 55, y: 20, width: 28.8462, height: 80 },
      { id: 'box', src: proofCheckBox, x: 85.9615, y: 86.875, width: 10.3846, height: 13.125 },
      { id: 'person', src: proofCheckPerson, x: 25.5769, y: 20.9375, width: 13.6538, height: 79.0625 },
      { id: 'magnifier-arm', src: proofCheckMagnifierArm, x: 36.1538, y: 24.375, width: 42.3077, height: 48.75 },
    ],
    slots: [],
  },
  'back-office-login': {
    width: 480,
    height: 320,
    clip: false,
    layers: [
      { id: 'backdrop', src: backOfficeLoginBackdrop, x: 5, y: 12.5, width: 90, height: 72.5 },
      { id: 'shadow', src: backOfficeLoginShadow, x: 5.8333, y: 85.3125, width: 88.3333, height: 4.375 },
      { id: 'storefront', src: backOfficeLoginStorefront, x: 67.5, y: 25, width: 23.3333, height: 62.5 },
      { id: 'awning', src: backOfficeLoginAwning, x: 66.6667, y: 21.25, width: 25, height: 10.9375 },
      { id: 'chair', src: backOfficeLoginChair, x: 17.5, y: 46.25, width: 19.1667, height: 40.625 },
      { id: 'desk', src: backOfficeLoginDesk, x: 34.1667, y: 57.5, width: 31.6667, height: 30 },
      { id: 'laptop', src: backOfficeLoginLaptop, x: 42.9167, y: 37.5, width: 20.8333, height: 20 },
      { id: 'owner', src: backOfficeLoginOwner, x: 19.5833, y: 31.25, width: 24.375, height: 56.25 },
      { id: 'accent', src: backOfficeLoginAccent, x: 10.8333, y: 24.6875, width: 51.0417, height: 37.8125 },
    ],
    slots: [],
  },
  'something-went-wrong': {
    width: 160,
    height: 160,
    clip: false,
    layers: [
      { id: 'backdrop', src: somethingWentWrongBackdrop, x: 10, y: 10, width: 80, height: 80 },
      { id: 'shadow', src: somethingWentWrongShadow, x: 25, y: 77.5, width: 50, height: 6.25 },
      { id: 'tablet', src: somethingWentWrongTablet, x: 27.5, y: 36.25, width: 45, height: 43.75 },
      { id: 'screen', src: somethingWentWrongScreen, x: 32.5, y: 41.875, width: 25, height: 20.625 },
      { id: 'badge', src: somethingWentWrongBadge, x: 57.5, y: 50, width: 25, height: 25 },
      { id: 'accent', src: somethingWentWrongAccent, x: 21.875, y: 22.5, width: 56.875, height: 10.625 },
    ],
    slots: [],
  },
  'no-search-results': {
    width: 160,
    height: 160,
    clip: false,
    layers: [
      { id: 'backdrop', src: noSearchResultsBackdrop, x: 10, y: 10, width: 80, height: 80 },
      { id: 'shadow', src: noSearchResultsShadow, x: 23.75, y: 78.125, width: 52.5, height: 6.25 },
      { id: 'tiles', src: noSearchResultsTiles, x: 21.25, y: 27.5, width: 53.75, height: 30 },
      { id: 'glass', src: noSearchResultsGlass, x: 35, y: 36.25, width: 43.75, height: 43.75 },
      { id: 'accent', src: noSearchResultsAccent, x: 21.25, y: 16.875, width: 58.125, height: 54.375 },
    ],
    slots: [],
  },
  'empty-transaction-history': {
    width: 160,
    height: 160,
    clip: false,
    layers: [
      { id: 'backdrop', src: emptyTransactionHistoryBackdrop, x: 10, y: 10, width: 80, height: 80 },
      { id: 'shadow', src: emptyTransactionHistoryShadow, x: 25, y: 78.125, width: 52.5, height: 6.25 },
      { id: 'receipt', src: emptyTransactionHistoryReceipt, x: 27.5, y: 21.25, width: 35, height: 55 },
      { id: 'clock', src: emptyTransactionHistoryClock, x: 51.25, y: 50, width: 27.5, height: 27.5 },
      { id: 'accent', src: emptyTransactionHistoryAccent, x: 15, y: 28.125, width: 63.125, height: 36.25 },
    ],
    slots: [],
  },
  'welcome': {
    width: 320,
    height: 240,
    clip: false,
    layers: [
      { id: 'backdrop', src: welcomeBackdrop, x: 7.5, y: 10, width: 85, height: 70 },
      { id: 'shadow', src: welcomeShadow, x: 12.5, y: 85.8333, width: 75, height: 5 },
      { id: 'storefront', src: welcomeStorefront, x: 22.5, y: 15, width: 56.25, height: 71.6667 },
      { id: 'awning', src: welcomeAwning, x: 21.25, y: 8.3333, width: 58.75, height: 14.1667 },
      { id: 'owner', src: welcomeOwner, x: 19.375, y: 25.8333, width: 22.8125, height: 60.8333 },
      { id: 'accent', src: welcomeAccent, x: 12.8125, y: 28.3333, width: 73.75, height: 22.0833 },
    ],
    slots: [],
  },
  'device-tablet': {
    width: 640,
    height: 408,
    clip: false,
    layers: [
      { id: 'frame', src: deviceTabletFrame, x: 0, y: 0, width: 100, height: 100 },
    ],
    slots: [
      { id: 'screen', after: 'frame', x: 2.1875, y: 3.4314, width: 95.625, height: 93.2598, radius: '2.2876% / 3.6794%' },
    ],
  },
  'device-phone': {
    width: 232,
    height: 504,
    clip: false,
    layers: [
      { id: 'frame', src: devicePhoneFrame, x: 0, y: 0, width: 100, height: 100 },
    ],
    slots: [
      { id: 'screen', after: 'frame', x: 3.8793, y: 1.7857, width: 92.2414, height: 96.3294, radius: '10.2804% / 4.5314%' },
    ],
  },
  'device-laptop': {
    width: 940,
    height: 592,
    clip: false,
    layers: [
      { id: 'frame', src: deviceLaptopFrame, x: 0, y: 0, width: 100, height: 98.9865 },
    ],
    slots: [
      { id: 'screen', after: 'frame', x: 7.0213, y: 3.0405, width: 85.9574, height: 90.5405, radius: '0.9901% / 1.4925%' },
    ],
  },
  'product-iced-coffee': {
    width: 54,
    height: 39.7059,
    clip: false,
    layers: [
      { id: 'art', src: productIcedCoffeeArt, x: 0, y: 0, width: 100, height: 100.7407 },
    ],
    slots: [],
  },
  'product-croissant': {
    width: 54,
    height: 39.7059,
    clip: false,
    layers: [
      { id: 'art', src: productCroissantArt, x: 0, y: 0, width: 100, height: 100.7407 },
    ],
    slots: [],
  },
  'product-fries': {
    width: 54,
    height: 39.7059,
    clip: false,
    layers: [
      { id: 'art', src: productFriesArt, x: 0, y: 0, width: 100, height: 100.7407 },
    ],
    slots: [],
  },
} as const
