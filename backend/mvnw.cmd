@REM ----------------------------------------------------------------------------
@REM Licensed to the Apache Software Foundation (ASF)
@REM Maven Wrapper startup batch script
@REM ----------------------------------------------------------------------------
@IF "%__MVNW_ARG0_NAME__%"=="" (SET "MAVEN_PROJECTBASEDIR=%~dp0") ELSE SET "MAVEN_PROJECTBASEDIR=%~dp0"
@SET MAVEN_WRAPPER_JAR="%MAVEN_PROJECTBASEDIR%.mvn\wrapper\maven-wrapper.jar"
@IF EXIST %MAVEN_WRAPPER_JAR% GOTO :runMavenWithJavaVersion
@IF NOT EXIST %MAVEN_WRAPPER_JAR% GOTO :downloadMavenWrapper
:downloadMavenWrapper
  powershell -Command "Invoke-WebRequest -Uri 'https://repo.maven.apache.org/maven2/org/apache/maven/wrapper/maven-wrapper/3.2.0/maven-wrapper-3.2.0.jar' -OutFile '%MAVEN_PROJECTBASEDIR%.mvn\wrapper\maven-wrapper.jar'"
:runMavenWithJavaVersion
  @SET JAVA_HOME_TEMP=%JAVA_HOME%
  java -jar %MAVEN_WRAPPER_JAR% %*
