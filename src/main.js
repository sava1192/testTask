import AppModel from './models/AppModel'
import AppView from './views/app/AppView'
import menusData from './menus.json'

const appModel = new AppModel({menus: menusData.menus})
new AppView({ model: appModel, menus: menusData.menus })

