package controller

import (
	"github.com/gin-gonic/gin"
	"github.com/nesangcode/kp-converter/internal/service"
	"github.com/spf13/viper"
	"net/http"
	"strings"
)

type DosenController struct {
	Vip          *viper.Viper
	DosenService *service.DosenService
}

func NewDosenController(vip *viper.Viper, dosenService *service.DosenService) *DosenController {
	return &DosenController{
		Vip:          vip,
		DosenService: dosenService,
	}
}

func (d *DosenController) Get(c *gin.Context) {
	dosen, err := d.DosenService.Get()
	if err != nil {
		c.JSON(http.StatusInternalServerError, err)
		return
	}

	for i, _ := range dosen {
		dosen[i].Nama = strings.ToUpper(dosen[i].Nama)
	}

	c.JSON(http.StatusOK, dosen)
}
