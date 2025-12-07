class CoursesCollection {
  selectors = {
    root: "[data-js-courses-list]",
  };

  constructor(courses) {
    this.courses = courses;
    this.currentCategory = "All";
    this.searchQuery = "";

    this.rootElement = document.querySelector(this.selectors.root);
    if (!this.rootElement) return;

    this.render();
  }

  setCategory(category) {
    this.currentCategory = category || "All";
    this.render();
  }

  setSearch(query) {
    this.searchQuery = (query || "").toLowerCase().trim();
    this.render();
  }

  get filteredCourses() {
    return this.courses.filter((course) => {
      // фильтр по категории
      if (
        this.currentCategory !== "All" &&
        course.category !== this.currentCategory
      ) {
        return false;
      }

      // фильтр по поиску
      if (this.searchQuery) {
        const inTitle = course.title.toLowerCase().includes(this.searchQuery);
        const inAuthor = course.author.toLowerCase().includes(this.searchQuery);
        return inTitle || inAuthor;
      }

      return true;
    });
  }

  createCardHTML(course) {
    return `
      <article class="course-card">
        <div class="course-card__image">
          <img src="${course.image}" alt="${course.title}">
        </div>

        <div class="course-card__body">
          <span class="course-card__badge" style="background-color: ${course.labelColor}">
            ${course.category}
          </span>

          <h3 class="course-card__title">
            ${course.title}
          </h3>

          <div class="course-card__meta">
            <span class="course-card__price">$${course.price}</span>
            <span class="course-card__author">| by ${course.author}</span>
          </div>
        </div>
      </article>
    `;
  }

  render() {
    this.rootElement.innerHTML = this.filteredCourses
      .map((course) => this.createCardHTML(course))
      .join("");
  }
}

export default CoursesCollection;
