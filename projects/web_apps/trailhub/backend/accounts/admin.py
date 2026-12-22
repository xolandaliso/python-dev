from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from django.contrib.auth.forms import AdminUserCreationForm, UserChangeForm
from .models import Profile, User

class AddUserForm(AdminUserCreationForm):
    class Meta:
        model = User
        fields = ("email",)

class EditUserForm(UserChangeForm):
    class Meta:
        model = User
        fields = "__all__"

class ProfileInline(admin.StackedInline):
    model = Profile
    can_delete = False

@admin.register(User)
class CustomUserAdmin(UserAdmin):
    add_form = AddUserForm
    form = EditUserForm
    model = User
    list_display = ("email", "is_staff", "is_active")
    list_filter = ("email", "is_staff", "is_active")
    fieldsets = (
        (None, {"fields": ("email", "password")}),
        ("Permissions", {"fields": ("is_staff", "is_active")}),
    )
    add_fieldsets = (
        (None, {
            "classes": ("wide",),
            "fields": ("email", "password1", "password2", "is_staff", "is_active"),
        }),
    )
    search_fields = ("email",)
    ordering = ("email",)
    inlines = [ProfileInline]