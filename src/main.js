import AppModel from './models/AppModel'
import AppView from './views/AppView'

const appModel = new AppModel()
new AppView({ model: appModel })

