package kr.co.iei.subject.medel.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import kr.co.iei.subject.medel.dao.SubjectDao;
import kr.co.iei.subject.medel.vo.Subject;

@Service
public class SubjectService {

	
	////오자마자 mapper에서 키워드와 정렬 처리하기 if사용하기
	
	@Autowired
	private SubjectDao subjectDao;

	public List<Subject> selectSubjects(String keyword, int order,Integer category) {
		return subjectDao.selectSubjects(keyword, order,category);
	}
}
