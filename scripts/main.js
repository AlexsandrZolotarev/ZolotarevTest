import CoursesCollection from "./CoursesCollection.js";
import courses from "./coursesData.js";
import TabsCollection from "./Tabs.js";

const coursesCollection = new CoursesCollection(courses);
new TabsCollection(coursesCollection);
