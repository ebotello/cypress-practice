@smoke @sdd.story
Feature: Echo POST API
  Como QA quiero validar el endpoint POST del Echo Server
  para asegurar que refleja correctamente el body y headers enviados

  Scenario: POST con JSON válido refleja el body correctamente
    When realizo una petición POST con un payload JSON válido
    Then el status code del POST es 200
    And el response time del POST es menor a 3 segundos
    And el header "Content-Type" del POST contiene "application/json"
    And el body del POST contiene los campos "data,headers,origin,url"
    And el campo "json" refleja el payload enviado

  Scenario: POST con body vacío retorna json nulo
    When realizo una petición POST con body vacío
    Then el status code del POST es 200
    And el response time del POST es menor a 3 segundos
    And el campo "json" del response es nulo

  Scenario: POST con header custom lo refleja en la respuesta
    When realizo una petición POST con header custom "X-Request-Id" valor "test-12345"
    Then el status code del POST es 200
    And el campo "headers" del POST refleja el header "X-Request-Id"

  Scenario: POST valida estructura completa del response
    When realizo una petición POST con un payload JSON válido
    Then el status code del POST es 200
    And el body del POST contiene los campos "data,files,form,headers,json,origin,url"
