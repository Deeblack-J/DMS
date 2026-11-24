package com.dms.dto.auth;
/* 
 *	로그인 폼의 요청값을 전달하는 DTO 
 *	계정 검증, 로그인 처리는 Service에서 수행
 */
public class LoginRequestDTO
{
	//지점ID 저장 여부, 체크시 "Y", 미체크시 null
	private String saveBranchId;
	//지점ID
	private String branchId;
	//직원 로그인 아이디
	private String staffId;
	//사용자가 입력한 비밀번호
	private String staffPw;

	/* ============================================================ */
	/* [2] Getter / Setter											*/
	/* ============================================================ */
	public String getSaveBranchId() {return saveBranchId;}
	public String getBranchId() 	{return branchId;}
	public String getStaffId() 		{return staffId;}
	public String getStaffPw() 		{return staffPw;}
	
	public void setSaveBranchId(String saveBranchId) {this.saveBranchId = saveBranchId;}
	public void setBranchId(String branchId) 		 {this.branchId = branchId;}
	public void setStaffId(String staffId) 			 {this.staffId = staffId;}
	public void setStaffPw(String staffPw) 			 {this.staffPw = staffPw;}
}
