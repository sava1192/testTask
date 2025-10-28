import Backbone from 'backbone'
import Handlebars from 'handlebars'
import template from './AppView.hbs?raw'
import './AppView.css'

import MenuView from '../components/menu/MenuView'
import TabsView from '../components/tabs/TabsView'
import ContentView from '../components/content/ContentView'

const AppView = Backbone.View.extend({
    el: '#app',
    template: Handlebars.compile(template),
    initialize: function(options) {
        this.model = options.model
        this.menus = options.menus
        this.render()
        new MenuView({ model: this.model, menus: this.menus, el: this.el.querySelector('#menu') })
        new TabsView({ model: this.model, menus: this.menus, el: this.el.querySelector('#tabs') })
        new ContentView({ model: this.model, menus: this.menus, el: this.el.querySelector('#content') })
    },
    render: function() {
        this.el.innerHTML = this.template({ menus: this.menus })
        return this
    }
})

export default AppView