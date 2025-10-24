import Backbone from 'backbone'

const AppModel = Backbone.Model.extend({
    defaults: {
        menu: null,
        tab: null,
        collapse: []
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