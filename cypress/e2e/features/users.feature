@smoke
Feature: Users API
  Como QA quiero validar los endpoints de Users

  @sdd.story
  Scenario: Obtener todos los usuarios
    Given el servicio de usuarios está disponible
    When consulto todos los usuarios
    Then la respuesta tiene status code 200
    And la respuesta contiene una lista de usuarios

  @sdd.story
  Scenario: Obtener un usuario por ID
    Given el servicio de usuarios está disponible
    When consulto el usuario con id 1
    Then la respuesta tiene status code 200
    And la respuesta contiene el campo "name"

  @sdd.story
  Scenario: Crear un nuevo usuario
    Given el servicio de usuarios está disponible
    When creo un usuario con nombre "Eilyn Botello" y email "eilyn@test.com"
    Then la respuesta tiene status code 201
