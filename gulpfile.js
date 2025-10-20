const path = require("path");

// Import required modules
const gulp = require("gulp");
const sass = require("gulp-sass")(require("sass"));
const postcss = require("gulp-postcss");
const concat = require("gulp-concat");
const browserSync = require("browser-sync").create();
const autoprefixer = require("gulp-autoprefixer");
const cleanCSS = require("gulp-clean-css");

console.log(path.join(__dirname, "node_modules"));

const nodepath = "node_modules/";

// Task to compile Sass and apply autoprefixer
gulp.task("sass", () => {
  return gulp
    .src("src/scss/**/*.scss") // Watch all .scss files in src/scss/
    .pipe(sass().on("error", sass.logError)) // Compile Sass
    .pipe(autoprefixer.default()) // Add vendor prefixes to CSS
    .pipe(cleanCSS()) // Minify CSS
    .pipe(gulp.dest("dist/css")) // Save compiled CSS to dist/css
    .pipe(browserSync.stream()); // Inject CSS changes into the browser
});

// Task to copy HTML files from src/ to dist/
gulp.task("copy-html", () => {
  return gulp.src("src/**/*.html").pipe(gulp.dest("dist"));
});

gulp.task("copy-images", () => {
  return gulp.src("src/assets/img/**/*").pipe(gulp.dest("dist/assets/img"));
});

gulp.task("copy-icons", () => {
  return gulp
    .src(["src/assets/icons/**/*"])
    .pipe(gulp.dest("dist/assets/icons"));
});

gulp.task("concat-js", () => {
  return gulp
    .src(["src/assets/js/main.js", "src/assets/js/components/navbar.js"])
    .pipe(concat("script.js"))
    .pipe(gulp.dest("dist/assets/js"));
});

gulp.task("concat-plugins", () => {
  return gulp
    .src([nodepath + "jquery/dist/jquery.min.js"])
    .pipe(concat("app.js"))
    .pipe(gulp.dest("dist/assets/js"));
});

// Task to set up BrowserSync and watch files
gulp.task("serve", () => {
  browserSync.init({
    server: {
      baseDir: "./dist", // Serve files from dist folder
    },
    notify: false, // Disable BrowserSync notifications
  });

  // Watch Sass files
  gulp.watch("src/scss/**/*.scss", gulp.series("sass"));

  // Watch HTML files and reload browser on changes
  gulp
    .watch("src/**/*.html", gulp.series("copy-html"))
    .on("change", browserSync.reload);

  gulp
    .watch("src/assets/js/**/*.js", gulp.series("concat-js"))
    .on("change", browserSync.reload);
  gulp
    .watch("src/assets/img/**/*", gulp.series("copy-images"))
    .on("change", browserSync.reload);

  // Watch asset files (like images, fonts) and copy them
  gulp
    .watch("src/assets/icons/**/*", gulp.series("copy-icons"))
    .on("change", browserSync.reload);
});

// Default task to run all tasks
gulp.task(
  "default",
  gulp.series(
    "sass",
    "copy-html",
    "concat-js",
    "copy-images",
    "concat-plugins",
    "copy-icons",
    "serve"
  )
);
