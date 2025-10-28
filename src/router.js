import Backbone from 'backbone'

const AppRouter = Backbone.Router.extend({
    routes: {
        '': 'updateUrl',
        ':menu/:tab': 'onRoute',
        ':menu/:tab?*query': 'onRoute'
    },

    initialize(options) {
        this.model = options.model;
        this.isNavigatingFromRoute = false;
        this.listenTo(this.model, 'change', this.updateUrl);
    },

    onRoute(menu, tab, query) {
        const params = new URLSearchParams(query);
        const collapseIds = (params.get('collapse') || '')
            .split(',')
            .filter(Boolean)
            .map(id => parseInt(id));

        this.isNavigatingFromRoute = true;
        this.model.set({
            menu: parseInt(menu),
            tab: parseInt(tab),
            collapse: collapseIds
        });
        this.isNavigatingFromRoute = false;
    },

    updateUrl() {
        if (this.isNavigatingFromRoute) return; 

        const menu = this.model.get('menu') || '';
        const tab = this.model.get('tab') || '';
        const ids = (this.model.get('collapse') || []).join(',');

        let fragment = `${menu}/${tab}`;
        if (ids.length) fragment += `?collapse=${ids}`;

        this.navigate(fragment, { trigger: false, replace: false });
    }
});

export default AppRouter
  