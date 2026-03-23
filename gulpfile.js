const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const sourcemaps = require('gulp-sourcemaps');
const uglify = require('gulp-uglify');
const imagemin = require('gulp-imagemin');
 
function comprimeImagens() {
    return gulp.src('./images/*.{jpg,png,gif,svg}')
        .pipe(imagemin())
        .pipe(gulp.dest('./build/images'));
}
 
function comprimeJavaScript() {
    return gulp.src('./src/js/*.js')
        .pipe(uglify())
        .pipe(gulp.dest('./build/scripts'));
}
 
function compilaSass() {
    return gulp.src('./src/scss/*.scss')
        .pipe(sourcemaps.init())
        .pipe(sass({ outputStyle: 'compressed' }))
        .pipe(sourcemaps.write('./maps'))
        .pipe(gulp.dest('./build/styles'));
}
 
exports.default = function () {
    gulp.watch('./src/scss/*.scss',            { ignoreInitial: false }, gulp.series(compilaSass));
    gulp.watch('./src/js/*.js',               { ignoreInitial: false }, gulp.series(comprimeJavaScript));
    gulp.watch('./images/*.{jpg,png,gif,svg}', { ignoreInitial: false }, gulp.series(comprimeImagens));
}