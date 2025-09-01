const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const cleanCSS = require('gulp-clean-css');
const sourcemaps = require('gulp-sourcemaps');
const uglify = require('gulp-uglify');
const imagemin = require('gulp-imagemin'); // versão 7.1.0

// --- Compilar e minificar SASS ---
gulp.task('sass', function () {
  return gulp.src('./source/styles/main.scss')
    .pipe(sourcemaps.init())
    .pipe(sass().on('error', sass.logError))
    .pipe(cleanCSS({ level: 2 }))
    .pipe(sourcemaps.write('./maps'))
    .pipe(gulp.dest('./build/styles'));
});

// --- Minificar JavaScript ---
gulp.task('scripts', function () {
  return gulp.src('./source/scripts/*.js')
    .pipe(uglify())
    .pipe(gulp.dest('./build/scripts'));
});

// --- Comprimir imagens ---
gulp.task('images', function () {
  return gulp.src('./source/images/*')
    .pipe(imagemin())
    .pipe(gulp.dest('./build/images'));
});

// --- Task Default (executa tudo e observa mudanças) ---
gulp.task('default', function () {
  gulp.watch('./source/styles/**/*.scss', gulp.series('sass'));
  gulp.watch('./source/scripts/*.js', gulp.series('scripts'));
  gulp.watch('./source/images/*', gulp.series('images'));
});
