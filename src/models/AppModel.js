import Backbone from 'backbone'

const AppModel = Backbone.Model.extend({
    defaults: {
        menu: null,
        tab: null,
        collapse: []
    },

    initialize: function(options) {
        // select first item by default
        this.set('menu', options.menus[0].id)
        this.set('tab', options.menus[0].tabs[0].id)
        this.set('collapse', options.menus[0].tabs[0].collapse.map(collapse => collapse.id))
    },

    toggleCollapse: function(collapseId) {
        const collapseSet = new Set(this.get('collapse'))
        collapseSet.has(collapseId)
            ? collapseSet.delete(collapseId)
            : collapseSet.add(collapseId)
        this.set('collapse', Array.from(collapseSet))
    }
})

export default AppModel