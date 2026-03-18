@smoke @sdd.story
Feature: Echo GET API
  Como QA quiero validar el endpoint GET del Echo Server
  para asegurar que refleja correctamente los datos de la request

  Scenario: GET sin parámetros retorna estructura válida
    When realizo una petición GET al echo server
    Then el status code es 200
    And el response time es menor a 3 segundos
    And el header "Content-Type" contiene "application/json"
    And el body contiene los campos "args,headers,origin,url"

  Scenario: GET con query params los refleja correctamente
    When realizo una petición GET con query params "language=es&framework=cypress"
    Then el status code es 200
    And el response time es menor a 3 segundos
    And el campo "args" refleja el param "language" con valor "es"
    And el campo "args" refleja el param "framework" con valor "cypress"

  Scenario: GET con header custom lo refleja en la respuesta
    When realizo una petición GET con header custom "X-Custom-Header" valor "qa-test-value"
    Then el status code es 200
    And el campo "headers" refleja el header "X-Custom-Header"

  Scenario: GET valida que el campo origin es un string válido
    When realizo una petición GET al echo server
    Then el status code es 200
    And el campo "origin" es un string no vacío
