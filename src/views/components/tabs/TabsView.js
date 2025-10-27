import Backbone from 'backbone'
import Handlebars from 'handlebars'
import template from './TabsView.hbs?raw'
import './TabsView.css'

const TabsView = Backbone.View.extend({
    el: '#tabs',
    template: Handlebars.compile(template),
    events: {
        'click .tab-item': 'onTabItemClick'
    },
    initialize: function(options) {
        this.model = options.model
        this.menus = options.menus
        this.listenTo(this.model, 'change:tab', this.render)
        this.render()
    },
    onTabItemClick: function(event) {
        event.preventDefault()
        this.model.set('tab', parseInt(event.currentTarget.dataset.id))
        this.render()
    },
    render: function() {
        const selectedMenuId = this.model.get('menu')
        const selectedMenu = this.menus.find(menu => menu.id === selectedMenuId)
        this.el.innerHTML = this.template({
            tabs: selectedMenu.tabs.map(tab => ({
                ...tab,
                selected: this.model.get('tab') === tab.id
            }))
        })
        return this
    }
})

export default TabsView