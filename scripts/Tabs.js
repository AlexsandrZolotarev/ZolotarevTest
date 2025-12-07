class TabsCollection {
  selectors = {
    tabsRoot: "[data-js-courses-tabs]",
    tab: "[data-js-courses-tab]",
    searchInput: "[data-js-courses-search-input]",
  };

  constructor(coursesCollection) {
    this.coursesCollection = coursesCollection;

    this.tabsRoot = document.querySelector(this.selectors.tabsRoot);
    this.searchInput = document.querySelector(this.selectors.searchInput);

    this.bindEvents();
  }

  bindEvents() {
    if (this.tabsRoot) {
      this.tabsRoot.addEventListener("click", this.onTabClick);
    }

    if (this.searchInput) {
      this.searchInput.addEventListener("input", this.onSearchInput);
    }
  }

  onTabClick = (event) => {
    const button = event.target.closest(this.selectors.tab);
    if (!button) return;

    const category = button.dataset.category || "All";

    // фильтрация курсов
    this.coursesCollection.setCategory(category);

    // переключаем active-класс
    this.tabsRoot.querySelectorAll(this.selectors.tab).forEach((tab) => {
      tab.classList.toggle("courses__tab--active", tab === button);
    });
  };

  onSearchInput = (event) => {
    const value = event.target.value;
    this.coursesCollection.setSearch(value);
  };
}

export default TabsCollection;
