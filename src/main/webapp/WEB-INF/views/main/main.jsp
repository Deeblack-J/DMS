<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<!DOCTYPE html>
<html lang="ko">
<head>
	<meta charset="UTF-8">
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
	
	<title>DMS 메인</title>

	<link rel="stylesheet" href="${pageContext.request.contextPath}/resources/css/">

	<script src="${pageContext.request.contextPath}/webjars/jquery/3.7.1/jquery.min.js" defer></script>
	<script src="${pageContext.request.contextPath}/resources/js/main/main.js" defer></script>
</head>
<body>

<!-- 로그인 성공시 전달받은 지점ID 저장 정보 -->
<div id="loginStorageData" data-login-completed="${loginCompleted}" data-remember-branch="${rememberBranch}" data-branch-id="<c:out value='${branchToRemember}'/>" hidden></div>
<div id="mainMsg"></div>

<!-- 로그아웃 버튼 -->
<form method="post" action="${pageContext.request.contextPath}/auth/logout">
	<button type="submit">로그아웃</button>
</form>
</body>
</html>