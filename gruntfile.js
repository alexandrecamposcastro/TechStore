module.exports = function(grunt) {
    grunt.initConfig({
        pkg: grunt.file.readJSON('package.json'),

        less: {
            development: {
                options: {
                    paths: ['less/'],
                    sourceMap: true,
                    sourceMapFilename: 'css/styles.css.map'
                },
                files: {
                    'css/styles.css': 'less/main.less'
                }
            },
            production: {
                options: {
                    paths: ['less/'],
                    compress: true,
                    cleancss: true
                },
                files: {
                    'css/styles.min.css': 'less/main.less'
                }
            }
        },

        uglify: {
            options: {
                banner: '/*! <%= pkg.name %> - v<%= pkg.version %> - <%= grunt.template.today("yyyy-mm-dd") %> */\n',
                sourceMap: true,
                mangle: true,
                compress: {
                    drop_console: true
                }
            },
            build: {
                files: {
                    'js/scripts.min.js': ['js/main.js', 'js/animations.js', 'js/cart.js']
                }
            }
        },

        watch: {
            less: {
                files: ['less/**/*.less'],
                tasks: ['less:development'],
                options: {
                    spawn: false,
                    livereload: true
                }
            },
            js: {
                files: ['js/**/*.js', '!js/**/*.min.js'],
                tasks: ['uglify'],
                options: {
                    spawn: false,
                    livereload: true
                }
            }
        },

        clean: {
            css: ['css/*.css', 'css/*.map'],
            js: ['js/*.min.js', 'js/*.map']
        }
    });

    grunt.loadNpmTasks('grunt-contrib-less');
    grunt.loadNpmTasks('grunt-contrib-uglify');
    grunt.loadNpmTasks('grunt-contrib-watch');
    grunt.loadNpmTasks('grunt-contrib-clean');

    grunt.registerTask('default', ['less:development', 'uglify']);
    grunt.registerTask('dev', ['less:development', 'uglify', 'watch']);
    grunt.registerTask('build', ['less:production', 'uglify']);
    grunt.registerTask('clean-all', ['clean:css', 'clean:js']);
};