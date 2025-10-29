import Backbone from 'backbone'
import AppModel from './models/AppModel'
import AppView from './views/app/AppView'
import menusData from './menus.json'
import AppRouter from './router'

const appModel = new AppModel({ menus: menusData.menus })
new AppRouter({ model: appModel })
Backbone.history.start({ pushState: true })
new AppView({ model: appModel, menus: menusData.menus })
