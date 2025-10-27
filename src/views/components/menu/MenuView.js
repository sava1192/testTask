import Backbone from 'backbone'
import Handlebars from 'handlebars'
import template from './MenuView.hbs?raw'
import './menuView.css'

const MenuView = Backbone.View.extend({
    el: '#menu',
    template: Handlebars.compile(template),
    events: {
        'click .menu-item': 'onMenuItemClick'
    },
    initialize: function(options) {
        this.model = options.model
        this.menus = options.menus
        this.render()
    },
    onMenuItemClick: function(event) {
        event.preventDefault()
        const menuId = parseInt(event.currentTarget.dataset.id)
        const menu = this.menus.find(menu => menu.id === menuId)
        this.model.set('menu', menuId)
        if (menu.tabs.length > 0) {
            // select first tab by default
            this.model.set('tab', menu.tabs[0].id)
        }
        this.render()
    },
    render: function() {
        const selectedMenuId = this.model.get('menu')
        this.el.innerHTML = this.template({
            menus: this.menus.map(menu => ({
                ...menu,
                selected: selectedMenuId === menu.id
            }))
        })
        return this
    }
})

export default MenuView