import Backbone from 'backbone'

const AppView = Backbone.View.extend({
    el: '#app',
    initialize: function(options) {
        this.model = options.model
        this.render()
    },
    render: function() {
        this.el.innerHTML = JSON.stringify(this.model.toJSON())
    }
})

export default AppView