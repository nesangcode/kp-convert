package controller

import (
	"github.com/gin-gonic/gin"
	"net/http"
)

type Dosen struct {
	ID   string `json:"id"`
	Nama string `json:"nama"`
}

func GetListDosen(c *gin.Context) {
	// Sample data — replace with DB query as needed
	dosenList := []Dosen{
		{ID: "d001", Nama: "Dr. Ahmad Fadli"},
		{ID: "d002", Nama: "Prof. Siti Nurhaliza"},
		{ID: "d003", Nama: "Ir. Bambang Sutrisno, M.T."},
	}

	c.JSON(http.StatusOK, dosenList)
}
