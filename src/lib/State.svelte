<script lang="ts">
  const youtube = "fa-brands fa-youtube fa-beat"

 type Info = {
    name: string;
    role: string;
    batch: number;
  }

  let info :Info = $state.raw({
    name: "Syam",
    role: "Frontend Developer",
    batch: 64,
  });

  // let batchNow = $derived(info.batch + 1);
  let batchNow = $derived.by(() => info.batch + 1);


  function change() {
    info.role = "Fullstack Developer";
    info = { ...info };
    info.batch = batchNow;
  }
</script>

<style>

.card {
  margin: auto;
  margin-top: 25vh;
  max-width: 800px;
  height: 60vh;
  background: grey;
  position: relative;
  display: flex;
  justify-content: space-evenly;
  align-items: center;
  overflow: hidden;
  border-radius: 20px;

  &::before {
    content: "";
    position: absolute;
    width: 500%;
    background: linear-gradient( 180deg, rgb(244, 0, 175), rgb(130, 4, 255));
    height: 50%;
    animation: rotBGimg 4s linear infinite;
    transition: all 0.2 linear;
  }
  &::after {
    content: "";
    position: absolute;
    background: #1a1d20;
    inset: 7px;
    border-radius: 15px;
  }

  /* for all element in the card component */
  * {
    z-index: 1; /* to make the element appear in front(::after)*/
    color: white;
  }

  /* card image start */
  .card-image {
    width: 30%;
    height: 230px;
    display: flex;
    flex-direction: column;
    justify-content: end;
    align-items: center;
    background: #2d2d2d;
    order: 1;
    text-align: center;

    .profile {
      border-radius: 10%;
      width: 150px;
      height: 150px;
    }

    h3 {
      font-family: "Playfair", serif;
    }
  }
  /* card image end */

  /* card content start */
  .card-content {
    width: 40%;
    text-align: center;

    h2 {
      font-family: "Raleway", sans-serif;
      font-size: 2.5rem;
      font-weight: bold;
      margin-bottom: 10px;
    }
    p {
      font-family: "Noto Sans Georgian", sans-serif;
      font-size: 1.2rem;
      line-height: 1.5;
      text-align: justify;
    }
    .container-buttons-icons {
      display: flex;
      flex-direction: column;
      gap: 30px;

      /* card buttons start */
      .buttons {
        display: flex;
        justify-content: space-between;

        .contact {
          background: linear-gradient(135deg, #667eea 0%, #0e18a4 100%);
          color: white;
          border: none;
          border-radius: 10px;
          padding: 12px 24px;
          font-size: 16px;
          font-weight: bold;
          cursor: pointer;
          transition: all 0.3s ease;

          &:hover {
            background: linear-gradient(135deg, #764ba2 0%, #667eea 100%);
            transform: translateY(-5px);
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
          }
        }

        .download {
          background: transparent;
          color: whitesmoke;
          border: 2px solid skyblue;
          border-radius: 10px;
          padding: 10px 20px;
          font-size: 14px;
          cursor: pointer;
          transition: all 0.3s ease;

          &:hover {
            background: blueviolet;
            color: white;
          }
        }
      }
      /* card buttons end */

      .icons {
        display: flex;
        font-size: 2rem;
        justify-content: center;
      }
    }
  }
  /* card content end */
}

/* line animation */
@keyframes rotBGimg {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

/* responsive for mobile & tablet */
@media (width <= 768px) {
  .card {
    margin-top: 10vh;
    height: 90vh;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 20px;

    .card-content {
      text-align: center;
      width: 90%;

      h2 {
        font-size: 1.5rem;
      }

      p {
        text-align: left;
        font-size: 1rem;
      }
      .buttons {
        display: flex;
        flex-direction: column;
        gap: 10px;
        align-items: center;

        button {
          width: 100%;
          font-size: 0.8rem;
        }
      }
    }

    .card-image {
      width: 95%;
      padding-top: 20px;
      height: auto;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      background: #2d2d2d;
      order: 1;
      text-align: center;

      .profile {
        border-radius: 50%;
        width: 100px;
        height: 100px;
      }
    }
  }
}
</style>

 <!--* Card start  -->
  <div class="card">

    <!--* item card right: image -->
    <div class="card-image">
      <img src="img/photo-profile.jpg" alt="Foto profil Muhamad Syamsudin" class="profile">
      <h3>Muhamad Syamsudin</h3>
    </div>

    <!--* item card left: content -->
    <div class="card-content">
      <h2>Hello {info.name}</h2>
      <p>My name is Syam, i'm currently studying at Dumbways Batch {info.batch}. I want to be a {info.role}.</p>

      <!-- buttons & icons start -->
      <div class="container-buttons-icons">

        <div class="buttons">
          <button class="contact" onclick={change}>contact me</button>
          <button class="download">Download CV
            <i class="fa-solid fa-download fa-beat-fade" style="color: #f8fcfc"></i>
          </button>
        </div>

        <div class="icons">
          <a href="https://youtube" aria-label="Youtube"><i class= {youtube}
              style="color: #de3a21;"></i></a>
          <a href="https://instagram" aria-label="Instagram"><i class="fa-brands fa-instagram fa-fade"
              style="color: #ca1655;"></i></a>
          <a href="https://whatsapp" aria-label="Whatsapp"><i class="fa-brands fa-whatsapp fa-shake" style="color: #2eaf2c;"></i></a>
          <a href="https://linkedin" aria-label="Linkedin"><i class="fa-brands fa-linkedin fa-bounce" style="color: #2c9cf2;"></i></a>
        </div>
      </div>
      <!-- buttons & icons end -->
    </div>
  </div>
  <!--* Card end -->