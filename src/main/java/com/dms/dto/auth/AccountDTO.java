package com.dms.dto.auth;
/*
 *	계정 정보 조회 DTO
 *	D_STAFF와 D_BRANCH를 연결하여 조회한 결과를 저장
 *	비밀번호 비교와 접속 가능 여부 판단은 Service에서 수행
 *	브라우저 요청값은 LoginRequestDTO로 별도 처리
 *	비밀번호 해시가 포함되므로 이 객체 전체를 화면, 로그인 세션등에 전달하지 않음
 */
public class AccountDTO
{
	/* ============================================================ */
	/* [1] 직원 계정 정보												*/
	/* ============================================================ */	
	// 직원번호 : VARCHAR2(28 CHAR)
	// 최초 등록 지점번호-ST-등록연도 4자리-일련번호 9자리
	// 예 : 12-ST-2026-000000001
	// 발급 후 변경, 재사용 금지
	private String staffNo;
	private String staffId;
	private String staffPwHash;
	private String staffName;
	private String staffStatus;
	private String staffActiveYn;
	
	/* ============================================================ */
	/* [2] 소속 지점 정보												*/
	/* ============================================================ */	
	// DB 내부 지점 식별번호 : NUMBER(10)
	private Long branchNo;
	private String branchId;
	private String branchName;
	private String branchActiveYn;
	
	/* ============================================================ */
	/* [3] Getter / Setter											*/
	/* ============================================================ */
	public String getStaffNo() 		  {return staffNo;}
	public String getStaffId() 		  {return staffId;}
	public String getStaffPwHash() 	  {return staffPwHash;}
	public String getStaffName() 	  {return staffName;}
	public String getStaffStatus() 	  {return staffStatus;}
	public String getStaffActiveYn()  {return staffActiveYn;}
	public Long getBranchNo() 		  {return branchNo;}
	public String getBranchId() 	  {return branchId;}
	public String getBranchName() 	  {return branchName;}
	public String getBranchActiveYn() {return branchActiveYn;}
	
	public void setStaffNo(String staffNo) 				 {this.staffNo = staffNo;}
	public void setStaffId(String staffId) 				 {this.staffId = staffId;}
	public void setStaffPwHash(String staffPwHash) 		 {this.staffPwHash = staffPwHash;}
	public void setStaffName(String staffName) 			 {this.staffName = staffName;}
	public void setStaffStatus(String staffStatus) 		 {this.staffStatus = staffStatus;}
	public void setStaffActiveYn(String staffActiveYn)   {this.staffActiveYn = staffActiveYn;}
	public void setBranchNo(Long branchNo) 				 {this.branchNo = branchNo;}
	public void setBranchId(String branchId) 			 {this.branchId = branchId;}
	public void setBranchName(String branchName) 		 {this.branchName = branchName;}
	public void setBranchActiveYn(String branchActiveYn) {this.branchActiveYn = branchActiveYn;}
}
