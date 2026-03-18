@regression
Feature: Posts API
  Como QA quiero validar los endpoints de Posts

  @sdd.story
  Scenario: Obtener todos los posts
    Given el servicio de posts está disponible
    When consulto todos los posts
    Then la respuesta de posts tiene status code 200
    And la respuesta contiene una lista de posts

  @sdd.story
  Scenario: Crear un nuevo post
    Given el servicio de posts está disponible
    When creo un post con titulo "Test Post" y body "Contenido de prueba" para el usuario 1
    Then la respuesta de posts tiene status code 201

  @sdd.story
  Scenario: Eliminar un post
    Given el servicio de posts está disponible
    When elimino el post con id 1
    Then la respuesta de posts tiene status code 200
