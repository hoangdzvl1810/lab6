import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { Row, Col, Table, Button, Container, Badge } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import { getSubjects, getQuestions, deleteQuestion } from "../config/api.js";

function Question() {
  const { id } = useParams();
  const [subjects, setSubjects] = useState([]);
  const [questions, setQuestions] = useState([]);

  const user = JSON.parse(localStorage.getItem("user")) || {};

  const loadData = async () => {
    try {
      const resQuestions = await getQuestions();
      setQuestions(resQuestions.data);

      const resSubjects = await getSubjects();
      setSubjects(resSubjects.data);
    } catch (error) {
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (questionId) => {
    const isConfirm = window.confirm("Bạn có muốn xóa câu hỏi này không?");
    if (isConfirm) {
      try {
        await deleteQuestion(questionId);
        setQuestions((prevQuestions) =>
          prevQuestions.filter((q) => q.id !== questionId)
        );
      } catch (error) {
        alert("Xóa câu hỏi thất bại!");
      }
    }
  };

  const currentSubject = subjects.find(
    (su) => String(su.id).toLowerCase() === String(id).toLowerCase()
  );

  const subjectQuestions = questions.filter(
    (qu) => String(qu.subjectId).toLowerCase() === String(id).toLowerCase()
  );

  return (
    <Container className="mt-4">
      <Row className="mb-3 align-items-center">
        <Col>
          <h3>
            Bộ câu hỏi môn: {currentSubject ? currentSubject.name : id} ({id})
          </h3>
        </Col>
        <Col className="text-end">
          <Button as={Link} to="/subjects" variant="secondary">
            Quay lại
          </Button>
        </Col>
      </Row>

      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th style={{ width: "5%" }}>ID</th>
            <th style={{ width: "30%" }}>Câu hỏi</th>
            <th style={{ width: "35%" }}>Các đáp án</th>
            <th style={{ width: "18%" }}>Đáp án đúng</th>
            <th style={{ width: "12%", textAlign: "center" }}>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {subjectQuestions.length === 0 ? (
            <tr>
              <td colSpan="5" className="text-center">
                Không có câu hỏi nào cho môn học này
              </td>
            </tr>
          ) : (
            subjectQuestions.map((q, index) => {
              const optionsList = Array.isArray(q.options)
                ? q.options.length === 1 && q.options[0].includes(";")
                  ? q.options[0].split(";").map((opt) => opt.trim())
                  : q.options
                : [];

              return (
                <tr key={q.id || index}>
                  <td>{index + 1}</td>
                  <td>{q.content}</td>
                  <td>
                    {q.options.join(", ")}
                  </td>
                  <td>
                   
                      {q.correctAnswer}
                    
                  </td>
                  <td className="text-center">
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDelete(q.id)}
                    >
                      Xóa
                    </Button>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </Table>
    </Container>
  );
}

export default Question;