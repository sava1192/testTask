import Backbone from 'backbone'

const AppModel = Backbone.Model.extend({
    defaults: {
        menu: null,
        tab: null,
        collapse: []
    },

    initialize: function(options) {
        this.menus = options.menus // immutable, don't listen to changes
        this.selectMenu(options.menus[0].id) // select first item by default
    },

    toggleCollapse: function(collapseId) {
        const collapseSet = new Set(this.get('collapse'))
        collapseSet.has(collapseId)
            ? collapseSet.delete(collapseId)
            : collapseSet.add(collapseId)
        this.set('collapse', Array.from(collapseSet))
    },

    selectTab: function(tabId) {
        this.set({
            tab: tabId,
            collapse: []
        })
    },

    selectMenu: function(menuId) {
        this.set({
            menu: menuId,
            tab: this.menus.find(menu => menu.id === menuId).tabs[0].id,
            collapse: []
        })
    }
})

export default AppModel