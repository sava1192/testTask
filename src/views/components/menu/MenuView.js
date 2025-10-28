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
        this.listenTo(this.model, 'change:menu', this.render)
        this.render()
    },
    onMenuItemClick: function(event) {
        this.model.selectMenu(parseInt(event.currentTarget.dataset.id))
    },
    render: function() {
        const selectedMenuId = this.model.get('menu')
        this.el.innerHTML = this.template({
            menus: this.model.menus.map(menu => ({
                ...menu,
                selected: selectedMenuId === menu.id
            }))
        })
        return this
    }
})

export default MenuView