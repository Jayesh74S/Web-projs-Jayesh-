var app = angular.module('onlineStoreApp', ['ngRoute']);

app.config(function($routeProvider) {
    $routeProvider
        .when('-personal', {
            templateUrl : 'pages-personal.html',
        })
        .when('/academic', {
            templateUrl : 'pages-academic.html',
        })
        .when('/project', {
            templateUrl : 'pages-project.html',
        })
        .when('/login', {
            templateUrl : 'pages-login.html',
        })
        .when('/signup', {
            templateUrl : 'pages-signup.html',
        })
        .otherwise({
            redirectTo: '-personal'
        });
});
