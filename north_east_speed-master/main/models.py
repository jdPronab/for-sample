from django.db import models

from django.conf import settings

User = settings.AUTH_USER_MODEL

class PrizeCatagory(models.Model):
	catergory = models.CharField(max_length=300)

	class Meta:
		verbose_name = 'Prize Category'
		verbose_name_plural = "Prize Categories"

	def __str__(self):
		return self.catergory

class Prize(models.Model):
    name = models.CharField(max_length=300)
    image = models.ImageField(upload_to='prize_images')
    catergory = models.ForeignKey(PrizeCatagory, blank=True, null=True, on_delete=models.CASCADE)
    quantity = models.PositiveIntegerField()

    class Meta:
        verbose_name = "Prize"
        verbose_name_plural = "Prizes"

    def __str__(self):
        return self.name


class Achievement(models.Model):
	name = models.CharField(max_length=300)
	image = models.ImageField(upload_to="achievement_images")
	threshold = models.PositiveIntegerField()


	class Meta:
		verbose_name = "Achievement"
		verbose_name_plural = "Achievements"

	def __str__(self):
		return self.name

class UserAchievements(models.Model):
	user = models.ForeignKey(User, on_delete=models.CASCADE)
	achievement = models.ForeignKey(Achievement, on_delete=models.CASCADE)

	class Meta:
		verbose_name = "Achievement"

	def __str__(self):
		return f'{self.achievement} by {self.user}'

class UserAddress(models.Model):
	user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="address")
	village = models.CharField(max_length=300)
	post_office = models.CharField(max_length=300)
	police_station = models.CharField(max_length=300)
	district = models.CharField(max_length=300)
	state = models.CharField(max_length=300)
	pin_code = models.CharField(max_length=10)

	class Meta:
		verbose_name = "User address"
		verbose_name_plural = "user addresses"

	def __str__(self):
		return self.village
