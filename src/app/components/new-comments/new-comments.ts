import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthServices } from '../../services/auth-services';
import { CommunServices } from '../../services/commun-services';

@Component({
  selector: 'app-new-comments',
  imports: [ReactiveFormsModule],
  templateUrl: './new-comments.html',
  styleUrl: './new-comments.css',
})
export class NewComments implements OnInit {

  public commentsForm!: FormGroup

  constructor(
    private authServices: AuthServices,
    public communServices: CommunServices
  ) {

  }

  ngOnInit(): void {
    this.initForm()
  }

  initForm() {
    this.commentsForm = new FormGroup({
      comments: new FormControl('',Validators.required),
      id_user_comment: new FormControl(this.authServices.userId,Validators.required),
      id_role_comment: new FormControl(this.authServices.userRole,Validators.required)
    })

  }

  onSubmit() {
    if(this.commentsForm.valid) {
      if(confirm('Va a crear un nuevo comentario. ¿Está seguro?')) {
        const currentIncident = this.communServices.inciden();
        
        if(currentIncident) {
          const newLogEntry = {
            incident_id: currentIncident.id,
            title: currentIncident.title,
            descriptiont: currentIncident.descriptiont,
            status: currentIncident.status,
            category: currentIncident.category,
            customer_id: currentIncident.customer_id,
            agent_id: currentIncident.agent_id,
            dispatcher_id: currentIncident.dispatcher_id,
            resolutor_id: currentIncident.resolutor_id,
            priority: currentIncident.priority,
            comments: this.commentsForm.value.comments,
            id_user_comment: this.authServices.userMail() || '',
            id_role_comment: this.authServices.userRole() || ''
          };
          
          console.log('Enviando comentario:', newLogEntry);
          this.communServices.addNewComment(newLogEntry);
          
          // Reset solo del campo comments, no de todo el formulario
          this.commentsForm.patchValue({
            comments: ''
          });
          this.commentsForm.markAsUntouched();
          this.commentsForm.markAsPristine();
        }
      }
    }
  }




}
