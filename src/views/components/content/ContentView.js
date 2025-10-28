import Backbone from 'backbone'
import Handlebars from 'handlebars'
import template from './ContentView.hbs?raw'

const ContentView = Backbone.View.extend({
    el: '#content',
    template: Handlebars.compile(template),
    events: {
        'click .collapse-item-header': 'onCollapseItemHeaderClick'
    },
    initialize: function(options) {
        this.model = options.model
        this.menus = options.menus
        this.listenTo(this.model, 'change:tab', this.render)
        this.listenTo(this.model, 'change:collapse', this.render)
        this.render()
    },
    onCollapseItemHeaderClick: function(event) {
        this.model.toggleCollapse(parseInt(event.currentTarget.parentNode.dataset.id))
    },
    render: function() {
        const selectedMenuId = this.model.get('menu')
        const menu = this.menus.find(menu => menu.id === selectedMenuId)
        const tab = menu.tabs.find(tab => tab.id === this.model.get('tab'))
        const collapseToRender = tab.collapse.map(collapse => ({
            ...collapse,
            collapsed: this.model.get('collapse').includes(collapse.id)
        }))
        this.el.innerHTML = this.template({ collapse: collapseToRender })
        return this
    }

})

export default ContentView